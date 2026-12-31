interface AdminTableProps {
  headers: string[];
  children: React.ReactNode;
}

export default function AdminTable({ headers, children }: AdminTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#dce3db] bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#e6ece5] text-left text-sm">
          <thead className="bg-[#f6f8f5]">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-4 py-3.5 text-xs font-semibold tracking-wider text-[#43584c] uppercase"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eef2ed] bg-white">
            {children}
          </tbody>
        </table>
      </div>
    </div>
  );
}
