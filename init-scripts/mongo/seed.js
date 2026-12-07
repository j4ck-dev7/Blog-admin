DB = db.getSiblingDB('blog');

DB.createUser({
  user: 'blog_user',
  pwd: 'senha_forte_app',
  roles: [{ role: 'readWrite', db: 'blog' }],
});

let articles = [];
for (let i = 0; i < 999; i++) {
  articles.push({
    title: `Title${i}`,
    slug: `title-${i}`,
    creationDate: new Date(),
    author: 'Admin',
    content: [
      {
        type: 'paragraph',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
      },
      {
        type: 'image',
        url: 'https://images.example.com/photo.jpg',
        caption: 'Sample Image',
        alt: 'Sample Image',
      },
      {
        type: 'paragraph',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
      },
      {
        type: 'paragraph',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
      },
      {
        type: 'image',
        url: 'https://images.example.com/photo.jpg',
        caption: 'Sample Image',
        alt: 'Sample Image',
      },
      {
        type: 'paragraph',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
      },
      {
        type: 'paragraph',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
      },
    ],
    banner: 'https://images.example.com/banner.jpg',
    viewsCount: 0,
    commentsCount: 0,
    likeCount: 0,
  });
}

DB.articles.insertMany(articles);

DB.articles.createIndex({ slug: 1 }, { unique: true });
DB.articles.createIndex({ creationDate: -1 });

print('Database seeding completed successfully.');
