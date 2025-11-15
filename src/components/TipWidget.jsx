export default function TipWidget({ creatorWallet }) {
  return (
    <div className="p-4 w-[300px] rounded-2xl shadow bg-white">
      <h2 className="font-bold text-lg">Send a Tip</h2>

      <input
        type="number"
        placeholder="Amount in USDC"
        className="border w-full p-2 rounded mt-3"
      />

      <button className="mt-4 bg-blue-500 w-full text-white p-2 rounded">
        Send Tip
      </button>
    </div>
  );
}