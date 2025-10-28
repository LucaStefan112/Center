"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { FaSort, FaTimes } from "react-icons/fa";
import { Button, Card } from "@heroui/react";

import IconManager from "@/utils/icons";

export type ItemListProps<T> = {
  title: string;
  icon?: ReactNode; // optional icon to display in the header
  className?: string;
  items: T[];
  sortField?: keyof T; // default field to sort by (e.g., "name")
  onSort?: (field: keyof T, order: "asc" | "desc") => void;
  renderCard: (item: T) => ReactNode; // function that returns the card content (with header, body, etc.)
  addLink?: string; // optional URL for the "Add New" button
  onAdd?: () => void; // optional add method
  onSave?: (items?: T[]) => void; // optional save method
  addButtonLabel?: string; // label for the add button (default: "Add New")
  saveButtonLabel?: string; // label for the save button (default: "Save")
  emptyMessage?: string; // message to display when there are no items
  onDelete?: (item: T) => void; // optional delete method,
  vertical?: boolean; // whether to display items vertically or horizontally
};

export default function ItemList<T>({
  title,
  icon,
  className,
  items,
  sortField,
  onSort,
  renderCard,
  addLink,
  onAdd,
  onSave,
  addButtonLabel = "Add",
  saveButtonLabel = "Save",
  emptyMessage = "No items found.",
  onDelete,
  vertical, // whether to display items vertically or horizontally
}: ItemListProps<T>) {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const handleSort = (field: keyof T) => {
    const order = sortOrder === "asc" ? "desc" : "asc";

    setSortOrder(order);
    onSort && onSort(field, order);
  };

  const handleDelete = (item: T) => {
    if (onDelete) {
      onDelete(item);
    }
  };

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          {icon}
          <h1 className="text-2xl font-bold">{title}</h1>
        </div>
        <div className="flex justify-end space-x-4">
          {onSort ? (
            <Button
              className="flex items-center bg-white"
              variant="bordered"
              onPress={() => sortField && handleSort(sortField)}
            >
              Sort by {String(sortField)} <FaSort className="w-5 h-5" />
            </Button>
          ) : null}

          {addLink && (
            <Link
              className="flex items-center bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
              href={addLink}
            >
              {addButtonLabel}
            </Link>
          )}

          {onAdd && (
            <Button
              className="flex items-center bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
              onPress={onAdd}
            >
              <IconManager.Add /> {addButtonLabel}
            </Button>
          )}

          {onSave && (
            <Button
              className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
              onPress={() => onSave(items)}
            >
              <IconManager.Save /> {saveButtonLabel}
            </Button>
          )}
        </div>
      </div>
      {items.length === 0 ? (
        <div className="text-center text-gray-500">{emptyMessage}</div>
      ) : (
        <div
          className={`grid ${
            vertical
              ? "grid-cols-1"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          } gap-4`}
        >
          {items.map((item, index) => (
            <Card
              key={(item as any).id || index} // use item.id if available, otherwise fallback to index
              className="relative hover:shadow-lg"
            >
              {/* Close Icon (delete button) */}
              {onDelete && (
                <button
                  className="absolute top-2 right-2 text-gray-500 hover:text-red-500 transition-colors z-10"
                  onClick={() => handleDelete(item)}
                >
                  <FaTimes
                    className="w-4 h-4 text-gray-500 hover:text-red-500"
                    onClick={() => handleDelete(item)}
                  />
                </button>
              )}

              {/* Card content */}
              {renderCard(item)}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
