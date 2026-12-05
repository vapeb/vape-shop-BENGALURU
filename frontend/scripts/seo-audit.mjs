import * as cheerio from "cheerio";

function parseArgs(argv) {
  let url = process.env.SEO_AUDIT_URL || "http://localhost:3000";
  let expectedOrigin =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.vapeshoppbangalore.com";
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--url" && argv[i + 1]) {
      url = argv[i + 1];
      i += 1;
    } else if (argv[i] === "--expected-origin" && argv[i + 1]) {
      expectedOrigin = argv[i + 1];
      i += 1;
    }
  }
  return {
    baseUrl: url.replace(/\/+$/, ""),
    expectedOrigin: expectedOrigin.trim().replace(/\/+$/, ""),
  };
}

async function fetchWithTimeout(targetUrl, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(targetUrl, {
      signal: controller.signal,
      redirect: "manual",
    });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const { baseUrl, expectedOrigin } = parseArgs(process.argv.slice(2));
  const results = [];
  const addResult = (status, check, evidence) => {
    results.push({ status, check, evidence });
    const icon = status === "PASS" ? "PASS" : status === "WARN" ? "WARN" : "FAIL";
    console.log(`[${icon}] ${check}: ${evidence}`);
  };

  console.log(`\nRunning SEO audit against ${baseUrl}\n`);

  // 1. Homepage HTTP 200 & HTML content-type
  let html = "";
  let res;
  try {
    res = await fetchWithTimeout(`${baseUrl}/`);
    const contentType = res.headers.get("content-type") || "";
    const xRobots = res.headers.get("x-robots-tag") || "";

    if (res.status === 200) {
      addResult("PASS", "Homepage HTTP status", `200 OK`);
    } else {
      addResult("FAIL", "Homepage HTTP status", `Expected 200, got ${res.status}`);
    }

    if (contentType.includes("text/html")) {
      addResult("PASS", "Content-Type header", contentType);
    } else {
      addResult("FAIL", "Content-Type header", `Expected text/html, got ${contentType}`);
    }

    if (xRobots.toLowerCase().includes("noindex")) {
      addResult("FAIL", "X-Robots-Tag header", `Unexpected noindex: ${xRobots}`);
    } else {
      addResult("PASS", "X-Robots-Tag header", xRobots || "Not set (indexable)");
    }

    html = await res.text();
  } catch (err) {
    addResult("FAIL", "Homepage fetch", err instanceof Error ? err.message : String(err));
    process.exit(1);
  }

  const $ = cheerio.load(html);

  // 2. Title, Description, Robots meta, Canonical
  const title = $("title").text().trim();
  const description = $('meta[name="description"]').attr("content")?.trim() || "";
  const robotsMeta = $('meta[name="robots"]').attr("content")?.trim() || "";
  const canonical = $('link[rel="canonical"]').attr("href")?.trim() || "";

  if (title.length >= 20 && title.length <= 80) {
    addResult("PASS", "Title tag", `"${title}" (${title.length} chars)`);
  } else if (title.length > 0) {
    addResult("WARN", "Title tag length", `"${title}" (${title.length} chars)`);
  } else {
    addResult("FAIL", "Title tag", "Missing <title>");
  }

  if (description.length >= 80 && description.length <= 180) {
    addResult("PASS", "Meta description", `${description.length} chars`);
  } else if (description.length > 0) {
    addResult("WARN", "Meta description length", `${description.length} chars`);
  } else {
    addResult("FAIL", "Meta description", "Missing meta description");
  }

  if (robotsMeta.toLowerCase().includes("noindex")) {
    addResult("FAIL", "Meta robots", `Unexpected noindex: ${robotsMeta}`);
  } else {
    addResult("PASS", "Meta robots", robotsMeta || "Default indexable");
  }

  if (expectedOrigin) {
    if (canonical.startsWith(expectedOrigin)) {
      addResult("PASS", "Canonical origin", canonical);
    } else {
      addResult(
        "FAIL",
        "Canonical origin",
        `Expected ${expectedOrigin}, got "${canonical || "missing"}"`
      );
    }
  } else {
    addResult(
      "WARN",
      "Production canonical",
      "NEXT_PUBLIC_SITE_URL not set; canonical omitted until production domain is configured"
    );
  }

  // 3. Primary H1, headings, visible content, duplicate IDs, image alt
  const h1Count = $("h1").length;
  const h1Text = $("h1").first().text().replace(/\s+/g, " ").trim();
  if (h1Count === 1 && h1Text.length > 10) {
    addResult("PASS", "Primary H1", `"${h1Text}"`);
  } else {
    addResult("FAIL", "Primary H1", `Found ${h1Count} H1 tags`);
  }

  const h2Count = $("h2").length;
  addResult(h2Count >= 3 ? "PASS" : "WARN", "Heading hierarchy", `${h2Count} H2 headings`);

  // Strip scripts/styles/hidden elements for visible word count
  const bodyClone = $("body").clone();
  bodyClone.find("script, style, noscript, [hidden], .sr-only").remove();
  const visibleWords = bodyClone.text().replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (visibleWords.length >= 250) {
    addResult("PASS", "Initial HTML visible content", `${visibleWords.length} words`);
  } else {
    addResult("WARN", "Initial HTML visible content", `Only ${visibleWords.length} words`);
  }

  // Duplicate IDs
  const idCounts = new Map();
  $("[id]").each((_, el) => {
    const id = $(el).attr("id");
    if (id) idCounts.set(id, (idCounts.get(id) || 0) + 1);
  });
  const dupIds = [...idCounts.entries()].filter(([, count]) => count > 1).map(([id]) => id);
  if (dupIds.length === 0) {
    addResult("PASS", "Duplicate IDs", "None");
  } else {
    addResult("FAIL", "Duplicate IDs", dupIds.join(", "));
  }

  // Image alt checks
  const imgsWithoutAlt = [];
  $("img").each((_, el) => {
    const alt = $(el).attr("alt");
    if (alt === undefined) {
      imgsWithoutAlt.push($(el).attr("src") || "unknown");
    }
  });
  if (imgsWithoutAlt.length === 0) {
    addResult("PASS", "Image alt attributes", `All ${$("img").length} <img> tags have alt`);
  } else {
    addResult("FAIL", "Image alt attributes", `Missing alt on: ${imgsWithoutAlt.join(", ")}`);
  }

  // Placeholder URL check
  if (html.includes("example.com")) {
    addResult("FAIL", "Placeholder URL check", "Found example.com in rendered HTML");
  } else {
    addResult("PASS", "Placeholder URL check", "No example.com found");
  }

  // 4. JSON-LD parsing
  const jsonLdScripts = $('script[type="application/ld+json"]');
  if (jsonLdScripts.length === 0) {
    addResult("FAIL", "JSON-LD structured data", "No JSON-LD scripts found");
  } else {
    let parseOk = true;
    let typesSummary = [];
    jsonLdScripts.each((_, el) => {
      try {
        const parsed = JSON.parse($(el).text());
        if (Array.isArray(parsed["@graph"])) {
          typesSummary = parsed["@graph"].map((node) => node["@type"]).filter(Boolean);
        } else if (parsed["@type"]) {
          typesSummary.push(parsed["@type"]);
        }
      } catch (err) {
        parseOk = false;
        addResult("FAIL", "JSON-LD syntax", err instanceof Error ? err.message : String(err));
      }
    });
    if (parseOk) {
      addResult("PASS", "JSON-LD structured data", `Parsed types: ${typesSummary.join(", ")}`);
    }
  }

  // 5. robots.txt & sitemap.xml
  try {
    const robotsRes = await fetchWithTimeout(`${baseUrl}/robots.txt`);
    const robotsText = await robotsRes.text();
    if (robotsRes.status === 200 && robotsText.includes("User-Agent")) {
      addResult("PASS", "robots.txt", "200 OK");
    } else if (robotsRes.status === 200 && robotsText.toLowerCase().includes("user-agent")) {
      addResult("PASS", "robots.txt", "200 OK");
    } else {
      addResult("FAIL", "robots.txt", `Status ${robotsRes.status}`);
    }
  } catch (err) {
    addResult("FAIL", "robots.txt", err instanceof Error ? err.message : String(err));
  }

  try {
    const sitemapRes = await fetchWithTimeout(`${baseUrl}/sitemap.xml`);
    if (sitemapRes.status === 200) {
      const sitemapText = await sitemapRes.text();
      if (expectedOrigin && !sitemapText.includes(expectedOrigin)) {
        addResult("WARN", "sitemap.xml", "200 OK, but expected origin not listed");
      } else {
        addResult("PASS", "sitemap.xml", expectedOrigin ? "200 OK with URLs" : "200 OK (empty until NEXT_PUBLIC_SITE_URL is set)");
      }
    } else {
      addResult("FAIL", "sitemap.xml", `Status ${sitemapRes.status}`);
    }
  } catch (err) {
    addResult("FAIL", "sitemap.xml", err instanceof Error ? err.message : String(err));
  }

  // 6. Public assets check (OG image, icon, banner, product images, sample product page)
  const assetsToCheck = [
    "/locations",
    "/blog",
    "/contact",
    "/blog/best-disposable-vape-in-bangalore-2026-guide",
    "/images/logo.jpg",
    "/images/brand-icon.jpg",
    "/Premium%20Vape%20Devices%20Neon%20Showcase%20(1).png",
    "/Premium%20Neon%20Vape%20Devices.png",
    "/opengraph-image",
    "/icon.jpg",
    "/apple-icon.jpg",
    "/products/iget-move-b50000-blueberry-raspberry-ice",
    ...Array.from({ length: 20 }, (_, i) => `/product/${i + 1}.png`),
  ];
  for (const assetPath of assetsToCheck) {
    try {
      const assetRes = await fetchWithTimeout(`${baseUrl}${assetPath}`);
      if (assetRes.status === 200) {
        addResult("PASS", `Asset ${assetPath}`, "200 OK");
      } else {
        addResult("FAIL", `Asset ${assetPath}`, `Expected 200, got ${assetRes.status}`);
      }
    } catch (err) {
      addResult("FAIL", `Asset ${assetPath}`, err instanceof Error ? err.message : String(err));
    }
  }

  const failures = results.filter((r) => r.status === "FAIL");
  const warnings = results.filter((r) => r.status === "WARN");
  console.log(
    `\nAudit summary: ${results.length - failures.length - warnings.length} passed, ${warnings.length} warnings, ${failures.length} failures.\n`
  );

  if (failures.length > 0) {
    process.exit(1);
  }
}

main();
