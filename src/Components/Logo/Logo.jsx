import { GraduationCap } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

function Logo() {
  return (
    <div className=''>
        <Link to="/" className="flex  items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-xl">
          <GraduationCap size={28} />
          <span>UniBook</span>
        </Link>
</div>
  )
}

export default Logo