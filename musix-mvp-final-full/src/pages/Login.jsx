export default function Login() {
  return (
    <div className="flex flex-col items-center justify-center p-10">
      <h2 className="text-3xl font-bold mb-6">Login</h2>
      <form className="space-y-4 w-full max-w-sm">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 bg-gray-800 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 bg-gray-800 rounded"
        />
        <button
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 p-3 rounded font-semibold"
        >
          Masuk
        </button>
      </form>
    </div>
  );
}
