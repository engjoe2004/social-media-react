import { useQueryClient } from '@tanstack/react-query'

import logo from '../assets/route.svg'
import { Dropdown, Label, Tabs } from '@heroui/react'
import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authContext } from '../Context/AuthContext'
import { userContext } from '../Context/UserContext'
import { Bell, House, Menu, User } from 'lucide-react'
export default function Navbar() {

const {user , setUser} = useContext(userContext)!
   const {setIsLoggedIn,setUserToken} = useContext(authContext)!
  let navigate = useNavigate()
  const client = useQueryClient()
  function logoutUser(){
    localStorage.removeItem('userToken');
    navigate('/login')
    setIsLoggedIn(false)
    setUserToken(null)
    setUser(null)
    client.clear()
  }
    return <> <nav className='bg-gray-200 p-4 sticky top-0 inset-e-0 inset-s-0 z-9999'>

            <div className="container mx-auto flex justify-between items-center">
                <div className="nav-logo">
                    <img src={logo} width={80} alt="" />
                </div>
                <div className="nav-links">
                    <Tabs className="w-full max-w-md">
                        <Tabs.ListContainer>
                            <Tabs.List aria-label="Options">
                                <Tabs.Tab id="feed">
                                    <Link className='flex gap-2' to={"/"}>
                                       
                                      <House size={18} />  Feed
                                    </Link>
                                    <Tabs.Indicator />
                                </Tabs.Tab>
                                <Tabs.Tab id="profile">
                                    <Link className='flex gap-2' to={"/profile"}>
                                      <User size={18}/>    Profile
                                    </Link>
                                    <Tabs.Indicator />
                                </Tabs.Tab>
                            <Tabs.Tab id="notifications">
                                <Link className='flex gap-2' to={"/notifications"}>
                                   <Bell size={18} /> Notifications
                                </Link>
                                    
                                    <Tabs.Indicator />
                                </Tabs.Tab>
                            </Tabs.List>
                        </Tabs.ListContainer>
                    </Tabs>
                </div>
                <div className="nav-actions">
                <Dropdown>
                    <Dropdown.Trigger>
                        
                        <span className="cursor-pointer flex gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg">
                           <Menu/> Hi {user?.name}
                           <span className='flex'><img src={user?.photo} width={30} height={30}/></span>
                        </span>
                    </Dropdown.Trigger>

                    <Dropdown.Popover>
                        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
                            <Dropdown.Item id="profile" textValue="profile" onClick={()=>navigate('/profile')}>
                                <Label>Profile</Label>
                            </Dropdown.Item>

                            <Dropdown.Item id="settings" textValue="Settings" onClick={()=>navigate('/profile')}>
                                <Label>Settings</Label>
                            </Dropdown.Item>

                            <Dropdown.Item  onClick={logoutUser} id="logout" textValue="logout" variant="danger">
                                <Label>Logout</Label>
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown.Popover>
                </Dropdown>
                </div>
            </div>
        </nav>
    </>
}
