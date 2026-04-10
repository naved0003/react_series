import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Root from './root/Root'
import Home from './componants/pages/Home'
import About from './componants/pages/About'
import Contact from './componants/pages/contact'
import DefaultRoute from './componants/route/DefaultRoute'
import GitInfo, { githubInfo } from './componants/pages/GitInfo'

function App() {
    // const router = createBrowserRouter([
    //     {
    //         path: '/',
    //         element: <Root/>,
    //         children: [
    //             {
    //                 path: '',
    //                 element:<Home/>
    //             },
    //             {
    //                 path:'about',
    //                 element:<About/>
    //             },
    //             {
    //                 path:'contact',
    //                 element:<Contact/>
    //             },
    //         ]
    //     }
    // ]);
    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path='/' element={<Root />} >
                <Route path='' element={<Home />} />
                <Route path='about' element={<About />} />
                <Route path='contact' element={<Contact />} />
                <Route loader={githubInfo} path='gitHub' element={<GitInfo />} />
                <Route path='/:userId' element={<DefaultRoute />} />
            </Route>
        )
    )
    return (
        <>
            <RouterProvider router={router} />
        </>
    )
}

export default App
