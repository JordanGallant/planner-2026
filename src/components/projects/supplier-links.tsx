'use client';

import { ExternalLink } from 'lucide-react';

const SUPPLIERS = [
  { name: 'Mouser', url: 'https://www.mouser.com', color: 'text-blue-400' },
  { name: 'DigiKey', url: 'https://www.digikey.com', color: 'text-red-400' },
  { name: 'AliExpress', url: 'https://www.aliexpress.com', color: 'text-orange-400' },
  { name: 'Adafruit', url: 'https://www.adafruit.com', color: 'text-green-400' },
  { name: 'SparkFun', url: 'https://www.sparkfun.com', color: 'text-red-300' },
];

export function SupplierLinks() {
  return (
    <div className="bg-card border border-card-border rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-4">Supplier Quick Links</h3>
      <div className="space-y-2">
        {SUPPLIERS.map(supplier => (
          <a
            key={supplier.name}
            href={supplier.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-lg hover:bg-card-border/30 transition-colors"
          >
            <span className={`text-sm font-medium ${supplier.color}`}>{supplier.name}</span>
            <ExternalLink size={14} className="text-muted" />
          </a>
        ))}
      </div>
    </div>
  );
}
