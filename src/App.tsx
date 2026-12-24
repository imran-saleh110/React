import Header from "./components/Header"
import HabitForm from "./components/HabitForm"
import {HabitList, type Habit} from "./components/HabitList"
import { useState } from "react"


//
// Whenever in react we want one custom component to
// talk to another, we need to do it from a page where both of them
// are being called.
// pass them functions to change a common state 
//

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([])

  function addHabit(name: string):void {
    setHabits(curr => [...curr, {id: crypto.randomUUID(), name}])
  }

  function deleteHabit(id: string):void {
    setHabits(curr => curr.filter(h => h.id !== id))
  }

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
      <Header />
      <HabitForm addHabit={addHabit}/>
      <HabitList deleteHabit={deleteHabit} habits={habits}/>
    </div>
  )
}
