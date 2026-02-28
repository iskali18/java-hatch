/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://javahatch.com',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: ['/api/*'],
}