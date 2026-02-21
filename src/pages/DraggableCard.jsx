import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

function DraggableCard({ note, children }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useDraggable({
      id: String(note.id),
    });

  console.log('DraggableCard render:', { noteId: note.id, isDragging });

  const style = {
    transform: transform ? CSS.Transform.toString(transform) : undefined,
    transition,
    opacity: isDragging ? 0.8 : 1,
    rotation: isDragging ? 2 : 0,
    scale: isDragging ? 1.05 : 1,
    zIndex: isDragging ? 1000 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`mb-3 ${isDragging ? 'cursor-grabbing shadow-2xl border-2 border-blue-400' : 'cursor-grab'}`}
    >
      {children}
    </div>
  );
}

export default DraggableCard;