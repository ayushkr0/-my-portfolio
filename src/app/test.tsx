export default function Test() {
  return (
    <div className="min-h-screen bg-background p-8">
      <h1 className="text-4xl font-bold text-text mb-4">Color Test</h1>
      <div className="space-y-4">
        <div className="p-4 bg-primary border rounded">Primary Background</div>
        <div className="p-4 bg-secondary text-white rounded">Secondary Background</div>
        <div className="p-4 bg-accent text-white rounded">Accent Background</div>
        <div className="text-accent text-2xl">Accent Text Color</div>
        <div className="text-text text-2xl">Text Color</div>
        <div className="glass-card">Glass Card Effect</div>
        <div className="gradient-text text-4xl font-bold">Gradient Text</div>
      </div>
    </div>
  );
}