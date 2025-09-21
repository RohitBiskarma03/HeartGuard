// Configuration for serve package
module.exports = {
  public: '.',
  cleanUrls: true,
  rewrites: [
    { source: '/pages/*', destination: '/pages/$1.html' }
  ],
  headers: [
    {
      source: '**/*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'no-cache, no-store, must-revalidate'
        }
      ]
    }
  ]
};