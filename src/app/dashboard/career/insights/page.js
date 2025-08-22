"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Textarea } from "../../../../components/ui/textarea";
import {
  Book,
  FilePlus,
  Search,
  Save,
  Trash2,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
} from "lucide-react";

// --- Sample Data for Notes ---
const initialNotebooks = {
  1: {
    id: 1,
    name: "Physics - Thermodynamics",
    notes: [
      {
        id: 101,
        title: "Zeroth Law & Temperature",
        content:
          "The Zeroth Law of Thermodynamics states that if two systems are each in thermal equilibrium with a third system, they are in thermal equilibrium with each other...",
        lastModified: "2025-08-22T20:00:00Z",
      },
      {
        id: 102,
        title: "First Law & Internal Energy",
        content:
          "The First Law, also known as the Law of Conservation of Energy, states that energy cannot be created or destroyed...",
        lastModified: "2025-08-21T11:00:00Z",
      },
    ],
  },
  2: {
    id: 2,
    name: "History - Modern India",
    notes: [
      {
        id: 201,
        title: "The Revolt of 1857",
        content:
          "Causes of the revolt included political, economic, military, and social factors...",
        lastModified: "2025-08-20T18:00:00Z",
      },
    ],
  },
};

export default function DigitalNotebookPage() {
  const [notebooks, setNotebooks] = useState(initialNotebooks);
  const [selectedNotebookId, setSelectedNotebookId] = useState(1);
  const [selectedNoteId, setSelectedNoteId] = useState(101);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState({
    title: "",
    content: "",
  });

  const selectedNotebook = notebooks[selectedNotebookId];
  const selectedNote = selectedNotebook?.notes.find(
    (n) => n.id === selectedNoteId
  );

  const filteredNotes = useMemo(() => {
    if (!selectedNotebook) return [];
    return selectedNotebook.notes.filter(
      (note) =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [selectedNotebook, searchTerm]);

  const handleCreateNewNote = () => {
    setSelectedNoteId(null);
    setIsCreatingNote(true);
    setNewNoteContent({ title: "", content: "" });
  };

  const handleSaveNote = () => {
    if (!newNoteContent.title || !newNoteContent.content) {
      alert("Please provide a title and content for your note.");
      return;
    }
    const newNote = {
      id: Date.now(),
      title: newNoteContent.title,
      content: newNoteContent.content,
      lastModified: new Date().toISOString(),
    };

    const updatedNotebooks = { ...notebooks };
    updatedNotebooks[selectedNotebookId].notes.unshift(newNote);
    setNotebooks(updatedNotebooks);

    setIsCreatingNote(false);
    setSelectedNoteId(newNote.id);
  };

  const handleCancelCreate = () => {
    setIsCreatingNote(false);
    if (selectedNotebook.notes.length > 0) {
      setSelectedNoteId(selectedNotebook.notes[0].id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-1">
            My Digital Notebook
          </h1>
          <p className="text-gray-400 text-lg">
            Your personal space to capture, organize, and review study notes.
          </p>
        </div>
        <Button
          onClick={handleCreateNewNote}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold shadow-lg transform hover:scale-105 transition-transform"
        >
          <FilePlus className="h-5 w-5 mr-2" />
          Create New Note
        </Button>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
        {/* Left Sidebar: Notebooks and Notes List */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Book className="h-5 w-5 text-purple-400" />
                Notebooks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {Object.values(notebooks).map((nb) => (
                <Button
                  key={nb.id}
                  onClick={() => {
                    setSelectedNotebookId(nb.id);
                    setSelectedNoteId(nb.notes[0]?.id || null);
                    setIsCreatingNote(false);
                  }}
                  variant="ghost"
                  className={`w-full justify-start ${
                    selectedNotebookId === nb.id
                      ? "bg-purple-500/20 text-purple-300"
                      : "hover:bg-gray-700"
                  }`}
                >
                  {nb.name}
                </Button>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-gray-800/50 border-gray-700 flex-grow flex flex-col">
            <CardHeader className="pb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search notes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-700/50 border-gray-600"
                />
              </div>
            </CardHeader>
            <CardContent className="flex-grow overflow-y-auto space-y-2 pr-2">
              {filteredNotes.map((note) => (
                <button
                  key={note.id}
                  onClick={() => {
                    setSelectedNoteId(note.id);
                    setIsCreatingNote(false);
                  }}
                  className={`w-full text-left p-3 rounded-md transition-colors ${
                    selectedNoteId === note.id
                      ? "bg-purple-500/20"
                      : "hover:bg-gray-700/50"
                  }`}
                >
                  <p
                    className={`font-medium truncate ${
                      selectedNoteId === note.id
                        ? "text-purple-300"
                        : "text-white"
                    }`}
                  >
                    {note.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                    {note.content}
                  </p>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Panel: Note Viewer / Editor */}
        <div className="lg:col-span-2">
          {isCreatingNote ? (
            <Card className="bg-gray-800/50 border-gray-700 h-full flex flex-col">
              <CardHeader>
                <Input
                  placeholder="Note Title..."
                  value={newNoteContent.title}
                  onChange={(e) =>
                    setNewNoteContent({
                      ...newNoteContent,
                      title: e.target.value,
                    })
                  }
                  className="text-2xl font-bold bg-transparent border-0 shadow-none focus-visible:ring-0 text-white placeholder:text-gray-500 p-0 h-auto"
                />
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <div className="flex items-center gap-2 p-2 bg-gray-900/50 border border-gray-600 rounded-t-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-300 hover:bg-gray-700"
                  >
                    <Bold className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-300 hover:bg-gray-700"
                  >
                    <Italic className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-300 hover:bg-gray-700"
                  >
                    <Underline className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-300 hover:bg-gray-700"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-300 hover:bg-gray-700"
                  >
                    <ListOrdered className="h-4 w-4" />
                  </Button>
                </div>
                <Textarea
                  placeholder="Start writing your notes here..."
                  value={newNoteContent.content}
                  onChange={(e) =>
                    setNewNoteContent({
                      ...newNoteContent,
                      content: e.target.value,
                    })
                  }
                  className="flex-grow bg-gray-800 text-base text-gray-300 border-gray-600 border-t-0 rounded-t-none focus-visible:ring-1 focus-visible:ring-purple-500 resize-none leading-relaxed"
                />
                <div className="flex justify-end gap-2 mt-4">
                  <Button
                    variant="ghost"
                    onClick={handleCancelCreate}
                    className="text-gray-300"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveNote}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Note
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : selectedNote ? (
            <Card className="bg-gray-800/50 border-gray-700 h-full flex flex-col">
              <CardHeader className="flex flex-row justify-between items-start">
                <div>
                  <CardTitle className="text-2xl font-bold text-white">
                    {selectedNote.title}
                  </CardTitle>
                  {/* --- THIS IS THE CORRECTED LINE --- */}
                  <p className="text-sm text-gray-400 mt-1">
                    Last modified:{" "}
                    {new Date(selectedNote.lastModified).toLocaleString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "numeric",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                        second: "numeric",
                        hour12: true,
                      }
                    )}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-400 hover:text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="flex-grow overflow-y-auto">
                <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed">
                  <p>{selectedNote.content}</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-gray-800/50 border-2 border-dashed border-gray-700 rounded-lg">
              <Book className="h-16 w-16 text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-400">
                Select a note to view
              </h3>
              <p className="text-gray-500">
                Or create a new one to get started.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
