export default function BlogPage() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">AI Blog</h1>
      <p>
        Stay updated with the latest news, tutorials, and insights about Artificial Intelligence
        and modern technology tools. Our blog brings expert opinions and guides to help you
        understand AI better.
      </p>

      <div className="mt-6 space-y-4">
        <article className="p-4 border rounded shadow">
          <h2 className="text-2xl font-semibold">🤖 Top 5 AI Tools in 2025</h2>
          <p className="text-gray-600 mt-2">
            Explore the most trending AI tools shaping the future of business.
          </p>
        </article>

        <article className="p-4 border rounded shadow">
          <h2 className="text-2xl font-semibold">⚡ How AI is Transforming Education</h2>
          <p className="text-gray-600 mt-2">
            AI-powered platforms are personalizing learning like never before.
          </p>
        </article>
      </div>
    </div>
  );
}
