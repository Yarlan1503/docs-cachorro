import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.cachorro.ink',
  output: 'static',

  integrations: [
    starlight({
      title: 'Cachorro Docs',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },

      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Yarlan1503',
        },
      ],

      editLink: {
        baseUrl: 'https://github.com/Yarlan1503/docs-cachorro/edit/main/',
      },

      lastUpdated: true,
      pagination: true,

      sidebar: [
        { label: 'Home', link: '/' },

        {
          label: 'MCP Memory',
          badge: 'v2',
          items: [
            { slug: 'mcp-memory/getting-started', label: 'Getting Started' },
            { slug: 'mcp-memory/configuration', label: 'Configuration' },
            { slug: 'mcp-memory/api-reference', label: 'API Reference' },
            {
              label: 'Guides',
              collapsed: true,
              items: [
                { slug: 'mcp-memory/guides/semantic-search', label: 'Semantic Search' },
                { slug: 'mcp-memory/guides/hybrid-search', label: 'Hybrid Search' },
                { slug: 'mcp-memory/guides/limbic-system', label: 'Limbic System' },
              ],
            },
            { slug: 'mcp-memory/migration', label: 'Migration' },
            { slug: 'mcp-memory/architecture', label: 'Architecture' },
          ],
        },

        {
          label: 'MCP Kanban',
          badge: 'New',
          items: [
            { slug: 'mcp-kanban/getting-started', label: 'Getting Started' },
            { slug: 'mcp-kanban/configuration', label: 'Configuration' },
            { slug: 'mcp-kanban/api-reference', label: 'API Reference' },
            {
              label: 'Guides',
              collapsed: true,
              items: [
                { slug: 'mcp-kanban/guides/multi-agent-workflows', label: 'Multi-Agent Workflows' },
                { slug: 'mcp-kanban/guides/board-management', label: 'Board Management' },
              ],
            },
          ],
        },

        {
          label: 'PensamientosDelCachorro',
          items: [
            { slug: 'pensamientos/overview', label: 'Overview' },
            { slug: 'pensamientos/methodology', label: 'Methodology' },
            { slug: 'pensamientos/data-sources', label: 'Data Sources' },
            {
              label: 'Findings',
              collapsed: true,
              items: [
                { slug: 'pensamientos/findings/crime-map-cdmx', label: 'Crime Map CDMX' },
                { slug: 'pensamientos/findings/predictive-model', label: 'Predictive Model' },
              ],
            },
          ],
        },

        {
          label: 'GitHub →',
          link: 'https://github.com/Yarlan1503',
          attrs: { target: '_blank' },
        },
      ],
    }),
  ],
});
