interface AdminTableProps {
  headers: string[];
  children: React.ReactNode;
}

export default function AdminTable({ headers, children }: AdminTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e6e2da] bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#efece5] text-left text-sm">
          <thead className="bg-[#faf9f6]">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-4 py-3.5 text-xs font-semibold tracking-wider text-[#5a5954] uppercase"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f2efe8] bg-white">
            {children}
          </tbody>
        </table>
      </div>
    </div>
  );
}
