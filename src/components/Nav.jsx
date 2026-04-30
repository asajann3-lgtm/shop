import React from 'react'
import NavItem from './NavItem'

const navData=[
    {id:1,title:"Home", path:"/" },
    {id:2,title:"About", path:"/about" },
    {id:3,title:"Shop", path:"/shop" },
    {id:4,title:"Contact", path:"/contact" },
]

export default function Nav() {
  return (
    <nav>
        <ul  className="flex gap-5">
            {navData.map((e)=><NavItem key={e.id} title={e.title} path={e.path}/>)}
        </ul>
    </nav>
  )
}
