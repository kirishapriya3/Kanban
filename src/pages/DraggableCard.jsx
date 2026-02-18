import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

function DraggableCard({ note, children }) {
  if (!note?.id) return null;

  const { attributes, listeners, setNodeRef, transform, transition } =
    useDraggable({
      id: String(note.id),
    });

  const style = {
     transform: transform ? CSS.Transform.toString(transform) : undefined, 
     transition, 
    };

  return (
    <div ref={setNodeRef} style={style} className="mb-3">
      
      <div
        {...listeners}
        {...attributes}
        onMouseDown={(e) => {
          if (e.target.closest("button")) return;
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default DraggableCard;

