{
  resolve: "@medusajs/medusa/file",
  options: {
    providers: [
      {
        resolve: "@medusajs/file-local",
        id: "local",
        options: {
          upload_dir: "uploads",
          backend_url: "http://localhost:9000",
        },
      },
    ],
  },
}
