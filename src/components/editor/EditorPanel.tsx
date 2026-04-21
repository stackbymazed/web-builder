import React, { useState } from 'react';
import { WebsiteData, Section } from '@/lib/types';
import { 
  Sparkles, 
  Layers, 
  Type, 
  Image as ImageIcon, 
  ChevronDown, 
  GripVertical,
  Plus,
  Trash2,
  ChevronRight
} from 'lucide-react';
import {
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface EditorPanelProps {
  data: WebsiteData | null;
  onGenerate: (prompt: string) => void;
  loading: boolean;
  activePageId: string;
  onActivePageChange: (id: string) => void;
  onUpdateSection: (pageId: string, sectionId: string, updates: Partial<Section>) => void;
  onReorderSections: (pageId: string, newSections: Section[]) => void;
}

function SortableItem({ section, onEdit }: { section: Section, onEdit: () => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="section-item glass-card flex items-center gap-3 p-3 mb-2 cursor-pointer group">
      <div {...attributes} {...listeners} className="cursor-grab text-gray-500 hover:text-white">
        <GripVertical size={16} />
      </div>
      <div className="flex-1" onClick={onEdit}>
        <div className="text-xs font-bold uppercase text-primary mb-1">{section.type}</div>
        <div className="text-sm font-medium truncate">{section.title || "Untitled Section"}</div>
      </div>
      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight size={16} />
      </div>
    </div>
  );
}

export function EditorPanel({
  data,
  onGenerate,
  loading,
  activePageId,
  onActivePageChange,
  onUpdateSection,
  onReorderSections
}: EditorPanelProps) {
  const [prompt, setPrompt] = useState("");
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const activePage = data?.pages.find(p => p.id === activePageId);
  const selectedSection = activePage?.sections.find(s => s.id === selectedSectionId);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = activePage!.sections.findIndex(s => s.id === active.id);
      const newIndex = activePage!.sections.findIndex(s => s.id === over.id);
      onReorderSections(activePageId, arrayMove(activePage!.sections, oldIndex, newIndex));
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="text-primary" size={20} /> AI Builder
        </h3>
        <div className="flex flex-col gap-3">
          <textarea
            className="input"
            rows={3}
            placeholder="e.g., Create a modern restaurant website with a focus on fresh ingredients and online booking..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button 
            className="btn btn-primary w-full" 
            onClick={() => onGenerate(prompt)}
            disabled={loading || !prompt}
          >
            {loading ? "Generating..." : "Generate Magic"}
          </button>
        </div>
      </div>

      {data && (
        <>
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-400 uppercase mb-3 px-1">Pages</h4>
            <div className="flex flex-wrap gap-2">
              {data.pages.map(page => (
                <button
                  key={page.id}
                  className={`btn btn-sm ${activePageId === page.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onActivePageChange(page.id)}
                >
                  {page.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-400 uppercase mb-3 px-1 flex justify-between items-center">
              Sections <Plus size={14} className="cursor-pointer" />
            </h4>
            
            <DndContext 
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext 
                items={activePage?.sections.map(s => s.id) || []}
                strategy={verticalListSortingStrategy}
              >
                {activePage?.sections.map((section) => (
                  <SortableItem 
                    key={section.id} 
                    section={section} 
                    onEdit={() => setSelectedSectionId(section.id)}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </div>

          {selectedSection && (
            <div className="section-editor fixed inset-0 glass z-50 p-8 flex items-center justify-center">
              <div className="glass-card w-full max-w-lg p-6 flex flex-col gap-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-bold">Edit Section: {selectedSection.type}</h3>
                  <button className="btn btn-ghost" onClick={() => setSelectedSectionId(null)}>×</button>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Title</label>
                  <input 
                    className="input" 
                    value={selectedSection.title || ""} 
                    onChange={(e) => onUpdateSection(activePageId, selectedSection.id, { title: e.target.value })}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Subtitle</label>
                  <input 
                    className="input" 
                    value={selectedSection.subtitle || ""} 
                    onChange={(e) => onUpdateSection(activePageId, selectedSection.id, { subtitle: e.target.value })}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                  <textarea 
                    className="input" 
                    rows={4}
                    value={selectedSection.description || ""} 
                    onChange={(e) => onUpdateSection(activePageId, selectedSection.id, { description: e.target.value })}
                  />
                </div>

                {selectedSection.buttonText !== undefined && (
                  <div className="flex gap-4">
                    <div className="flex-1 flex flex-col gap-2">
                      <label className="text-xs font-bold text-gray-400 uppercase">Button Text</label>
                      <input 
                        className="input" 
                        value={selectedSection.buttonText || ""} 
                        onChange={(e) => onUpdateSection(activePageId, selectedSection.id, { buttonText: e.target.value })}
                      />
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <label className="text-xs font-bold text-gray-400 uppercase">Button Link</label>
                      <input 
                        className="input" 
                        value={selectedSection.buttonLink || ""} 
                        onChange={(e) => onUpdateSection(activePageId, selectedSection.id, { buttonLink: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-4 flex justify-end gap-3">
                  <button className="btn btn-secondary" onClick={() => setSelectedSectionId(null)}>Close</button>
                  <button className="btn btn-primary" onClick={() => setSelectedSectionId(null)}>Save Changes</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
