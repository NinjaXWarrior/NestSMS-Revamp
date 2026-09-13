"use client";

import { memo, useCallback, useMemo, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { PRODUCTS } from "./constants";
import Dropdown from "./Dropdown";

interface ProductSelectorProps {
  selectedProducts: string[];
  onToggle: (product: string) => void;
  onRemove: (product: string) => void;
  error?: string;
}

function ProductSelector({ selectedProducts, onToggle, onRemove, error }: ProductSelectorProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery],
  );

  const handleToggle = useCallback(
    (product: string) => {
      onToggle(product);
      setSearchQuery("");
      setPopoverOpen(false);
    },
    [onToggle],
  );

  const handleClose = useCallback(() => setPopoverOpen(false), []);

  return (
    <div>
      <label className="mb-1 block text-base font-bold text-gray-700">
        Service Type <span className="text-red-500">*</span>
      </label>
      <Dropdown
        open={popoverOpen}
        onClose={handleClose}
        trigger={
          <button
            type="button"
            onClick={() => setPopoverOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-md border border-gray-200 bg-[#E8E8EE]/5 px-3 py-3 text-left text-sm font-medium text-gray-700 transition-all outline-none focus:ring-1 focus:ring-blue-500"
          >
            <span
              className={
                selectedProducts.length ? "flex flex-wrap gap-1.5 text-gray-800" : "text-gray-500"
              }
            >
              {selectedProducts.length
                ? selectedProducts.map((p) => (
                    <span
                      key={p}
                      className="flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-base text-blue-800"
                    >
                      {p}
                      <X
                        size={16}
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(p);
                        }}
                        className="cursor-pointer hover:text-red-500"
                      />
                    </span>
                  ))
                : "Select a service type"}
            </span>
            <ChevronDown size={16} className="ml-2 shrink-0 text-gray-500" />
          </button>
        }
        content={
          <div className="z-50 w-full rounded-md border border-gray-200 bg-white shadow-xl">
            <div className="flex items-center border-b border-gray-100 px-3">
              <Search size={14} className="mr-2 shrink-0 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent py-2.5 outline-none placeholder:text-gray-400"
              />
            </div>
            <div className="max-h-40 overflow-y-auto p-1 text-base">
              {filteredProducts.length === 0 ? (
                <div className="py-4 text-center text-gray-500">No product found.</div>
              ) : (
                filteredProducts.map((product) => {
                  const selected = selectedProducts.includes(product);
                  return (
                    <div
                      key={product}
                      onClick={() => handleToggle(product)}
                      className={`flex cursor-pointer items-center justify-between rounded-sm px-2 py-2 transition-colors ${
                        selected ? "bg-blue-50 font-medium text-blue-900" : "hover:bg-gray-100/50"
                      }`}
                    >
                      {product}
                      {selected && <Check size={14} className="text-blue-600" />}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        }
      />
      {error && <p className="mt-0.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default memo(ProductSelector);
