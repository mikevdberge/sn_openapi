import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  site: {
    title: "ServiceNow API Documentation",    
    logo: {
      src: { light: "/logo-light.svg", dark: "/servicenow-logo.png" },
      alt: "ServiceNow",
      width: "250px",
    },
    showPoweredBy: false,    
  },
  navigation: [
    {
      type: "category",
      label: "Documentation",
      items: [
        {
          type: "category",
          label: "Getting Started",
          icon: "sparkles",
          items: [
            "/introduction",
            {
              type: "link",
              icon: "folder-cog",
              badge: {
                label: "new",
                color: "purple",
              },
              label: "API Reference",
              to: "/api",
            },            
          ],
        },
        {
          type: "category",
          label: "Useful Links",
          collapsible: false,
          icon: "link",
          items: [
            {
              type: "link",
              icon: "book",
              label: "Zudoku Docs",
              to: "https://zudoku.dev/docs/",
            },
          ],
        },
      ],
    },
    {
      type: "link",
      to: "/api",
      label: "API Reference",
    },
    {
      type: "link",
      to: "/catalog",
      label: "API Catalog",
    },

  ],
  redirects: [{ from: "/", to: "/introduction" }],
  catalogs: {
    path: "/catalog",
    label: "API Catalog",
  },
  apis: [
    {
      type: "file",
      input: [
        // Order of the array determines the order of the versions
        "../openapi-merge/servicenow_snapi.yaml",
      ],
      path: "/api",
    },
    {
      type: "file",
      input: "../lcm_snapi.yaml",
      path: "/api/lcm",
      categories: [{ label: "ServiceNow", tags: ["LCM"] }],
    },
    {
      type: "file",
      input: "../ServiceNow_ITSM_API_v3.yaml",
      path: "/api/lcm",
      categories: [{ label: "ServiceNow", tags: ["ITSM"] }],
    },    
  ],
  "metadata": {
    "title": "ServiceNow API documentation",
    "description": "This is an example description for the website.",
    "logo": "https://example.com/logo.png",
    "favicon": "/favicon.png",
    "generator": "Zudoku",
    "applicationName": "ServiceNow",
    "referrer": "no-referrer",
    "keywords": ["example", "website", "metadata", "SEO"],
    "authors": ["Mike van den Berge"],
    "creator": "Mike van den Berge",
    "publisher": "Example Publisher Inc."
  }
};

export default config;
