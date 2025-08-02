import { useState } from 'react';
import mockRunApi from '../utils/mockApi';

export default function QueryForm() {
  const [documentUrl, setDocumentUrl] = useState(
    'https://hackrx.blob.core.windows.net/assets/Arogya%20Sanjeevani%20Policy%20-%20CIN%20-%20U10200WB1906GOI001713%201.pdf?sv=2023-01-03&st=2025-07-21T08%3A29%3A02Z&se=2025-09-22T08%3A29%3A00Z&sr=b&sp=r&sig=nzrz1K9Iurt%2BBXom%2FB%2BMPTFMFP3PRnIvEsipAX10Ig4%3D'
  );
  const [questions, setQuestions] = useState(`What is the grace period for premium payment?
What is the waiting period for pre-existing diseases?
Does this policy cover maternity expenses?
What is the waiting period for cataract surgery?
Are the medical expenses for an organ donor covered?`);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const questionList = questions
      .split('\n')
      .map(q => q.trim())
      .filter(q => q.length > 0);

    setLoading(true);
    try {
      const result = await mockRunApi({ documents: documentUrl, questions: questionList });
      setAnswers(result.answers);
    } catch (err) {
      alert("Error processing request");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Document PDF URL
          </label>
          <input
            type="text"
            value={documentUrl}
            onChange={(e) => setDocumentUrl(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Questions (one per line)
          </label>
          <textarea
            value={questions}
            onChange={(e) => setQuestions(e.target.value)}
            rows="6"
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Submit Questions'}
        </button>
      </form>

      {/* Answers Display */}
      {answers.length > 0 && (
        <div className="mt-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Answers</h2>
          <ul className="space-y-4">
            {answers.map((answer, i) => (
              <li key={i} className="border-b pb-2">
                <strong>Q{i + 1}:</strong> {answer}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}