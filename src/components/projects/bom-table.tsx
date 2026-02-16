'use client';

import { ExternalLink } from 'lucide-react';
import type { BomItem } from '@/lib/types';
import { formatEur } from '@/lib/utils';

export function BomTable({ items }: { items: BomItem[] }) {
  if (items.length === 0) {
    return (
      <div className="bg-card border border-card-border rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-3">Bill of Materials</h3>
        <p className="text-muted text-sm">
          No BOM extracted yet. Click &quot;Extract BOM&quot; to analyze the project.
        </p>
      </div>
    );
  }

  const totalCost = items.reduce((sum, item) =>
    sum + (item.estimatedPriceEur ?? 0) * item.quantity, 0
  );

  return (
    <div className="bg-card border border-card-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Bill of Materials</h3>
        {totalCost > 0 && (
          <span className="text-sm text-accent font-medium">
            Total: {formatEur(totalCost)}
          </span>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-card-border">
              <th className="text-left py-2 text-muted font-medium">Component</th>
              <th className="text-center py-2 text-muted font-medium">Qty</th>
              <th className="text-left py-2 text-muted font-medium">Specs</th>
              <th className="text-right py-2 text-muted font-medium">Price</th>
              <th className="text-right py-2 text-muted font-medium">Buy</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-b border-card-border/50 hover:bg-card-border/20">
                <td className="py-3 font-medium">{item.componentName}</td>
                <td className="py-3 text-center text-muted">{item.quantity}</td>
                <td className="py-3 text-muted text-xs">{item.specifications}</td>
                <td className="py-3 text-right">
                  {item.estimatedPriceEur ? formatEur(item.estimatedPriceEur) : '—'}
                </td>
                <td className="py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <a
                      href={item.mouserUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-1.5 py-0.5 text-xs rounded bg-card-border text-muted hover:text-accent transition-colors"
                      title="Mouser"
                    >
                      M
                    </a>
                    <a
                      href={item.digikeyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-1.5 py-0.5 text-xs rounded bg-card-border text-muted hover:text-accent transition-colors"
                      title="DigiKey"
                    >
                      DK
                    </a>
                    <a
                      href={item.aliexpressUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-1.5 py-0.5 text-xs rounded bg-card-border text-muted hover:text-accent transition-colors"
                      title="AliExpress"
                    >
                      Ali
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
