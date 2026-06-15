export function Progress({ value }: { value: number }) {
  return <div className="h-2 rounded-full bg-gray-100"><div className="h-2 rounded-full bg-cf-blue" style={{ width: `${value}%` }} /></div>;
}
