import response from "../data/posts";

function CardList() {
  return (
    <section className="px-8 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">Article Cards</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {response.results.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={`${post.image}?random=${post.id}`}
              alt={post.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                {post.title}
              </h3>

              <p className="text-gray-600 whitespace-pre-line">{post.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CardList;
