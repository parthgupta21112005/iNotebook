import React from 'react'
import { useContext, useEffect } from 'react'
import noteContext from '../context/notes/noteContext'
function About() {
  const a = useContext(noteContext)//use context ki help se use kar sakte ho import ke ander ke elements ko
  useEffect(() => {
    a.update();
    // eslint-disable-next-line
  }, [])

  return (
    <div>This is about {a.state.name} and he is in class {a.state.class}</div>
  )
}

export default About