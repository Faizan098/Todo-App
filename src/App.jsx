import React, { useState, useEffect } from 'react'
import Animate from './components/Animate'
import Notification from './components/Notification'
import Header from './components/Header'
import StatsGrid from './components/StatsGrid'
import Input from './components/Input'
import TodoList from './components/TodoList'
import ClearButton from './components/ClearButton'

let STORAGE_KEY = "todos"
const App = () => {


  const [todos, setTodos] = useState([])
  const [input, setInput] = useState("")
  const [notification, setNotifcation] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState("")
  const [hasloaded, setHasLoaded] = useState(false)

  console.log(todos, "mytodos")

  // Local Storage Get Data
  useEffect(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      setTodos(JSON.parse(data))
    } catch (error) {

    } finally {
      setHasLoaded(true)
    }
  }, [])


  // Local Storage set data

  useEffect(() => {
    if (!hasloaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch (error) {

    }
  }, [todos, hasloaded])




  // Show Notification

  const showNotification = (message, type) => {
    setNotifcation({ message, type });
    setTimeout(() => {
      setNotifcation(null)
    }, 3000);
  }

  // Add Todos
  const handleAddTodos = () => {
    if (input.trim() == "") return;

    const newTodos = {
      id: Date.now(),
      text: input,
      completed: false,
      createdAt: new Date().toISOString,
    }

    setTodos([newTodos, ...todos]);
    setInput("")
    showNotification("✨ Task Added", "success");
  }

  // Handle keyPress For Todos Add
  const handleKeyPress = (e) => {
    if (e.key == "Enter") {
      handleAddTodos()
    }
  }

  // Handle keyPress For Updated Todos Add
  const handleUpdatedKeyPress = (e, id) => {
    if (e.key === "Enter") {
      saveTodos(id)
    }
    else if (e.key == "ESC") {
      cancelEditing(id)
    }
  }

  const onToggle = (id) => {
    !setTodos(todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo));

    const todo = todos.find((item) => item.id === id);

    if (!todo.completed) {
      showNotification("🎊 Great Job Task Is completed", "success")
    }
  }

  // Start Editing
  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text)
  }

  // Update Todos

  const saveTodos = (id) => {
    if (!editingText.trim()) return;
    setTodos(todos.map((todo) => todo.id == id ? { ...todo, text: editingText } : todo));
    setEditingId(null);
    setEditingText("");
    showNotification("Task Updated", "Success")
  }

  // Cancel Editing

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("")
  }


  // Delete Todos

  const onDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id))
    showNotification("Task Deleted", "error")
  }


  // Clear Completed Todos
  const completedTodos = () => {
    setTodos(todos.filter((todo) => !todo.completed))
    showNotification("Completed Task Remove")
  }


  const totalTodosLength = todos.length
  const activeTodosLength = todos.filter((todo) => !todo.completed).length
  const completedTodosLength = todos.filter((todo) => todo.completed).length
  const progress = todos.length > 0 ? (completedTodosLength / totalTodosLength) * 100 : 0

  console.log(activeTodosLength, "active")
  return (

    <>

      <div className='mih-h-screen bg-linear-to-br from-indigo-950 via-purple-950 to-pink-950 p-3 sm:p-6 relative overflow-hidden' style={{ minHeight: "100vh" }}>
        <Animate />
        <Notification notification={notification} onClose={() => setNotifcation(null)} />

        <div className='max-w-3xl mx-auto relative z-10'>
          <Header activeTodos={activeTodosLength} progress={progress} />

          <StatsGrid activeTodos={activeTodosLength} totalTodos={totalTodosLength} completedTodos={completedTodosLength} />

          <Input value={input} onAdd={handleAddTodos} onChange={(e) => setInput(e.target.value)} onKeyPress={handleKeyPress} />

          <TodoList todos={todos} onToggle={onToggle} onDelete={onDelete} onStartEdit={startEditing} onSaveEdit={saveTodos} onCancelEdit={cancelEditing} editingId={editingId} editingText={editingText} onEditTextChange={(e) => setEditingText(e.target.value)} onEditKeyPress={handleUpdatedKeyPress} />

          <ClearButton onClick={completedTodos} />
        </div>

        <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
      </div>
    </>
  )
}

export default App