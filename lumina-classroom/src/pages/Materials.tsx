import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function Materials() {
  return (
    <div className="flex h-screen bg-app-bg text-app-text overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 p-6 overflow-y-auto">
          <div className="bg-app-surface border border-app-border rounded-3xl p-8">
            <h1 className="text-3xl font-bold mb-4">Materials</h1>

            <p className="text-app-muted">
              Course materials section is now active.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}