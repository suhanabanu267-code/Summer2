import { NavLink } from "react-router-dom";
import { FaHome, FaHeart, FaList } from "react-icons/fa";
import { MdLocalMovies } from "react-icons/md";

import { useMovies } from "../context/MovieContext";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";


function Sidebar(){

const { 
  isDarkMode,
  movies
}=useMovies();


const {
  isLoggedIn
}=useAuth();


const {
  openLoginPopup
}=useUI();




const watchlistCount =
movies.filter(
movie=>movie.status==="watchlist"
).length;



const watchingCount =
movies.filter(
movie=>movie.status==="watching"
).length;



const favoriteCount =
movies.filter(
movie=>movie.favorite
).length;






const protectedClick=(e)=>{


if(!isLoggedIn){

e.preventDefault();

openLoginPopup();

}


};






const linkClass=({isActive})=>`

flex items-center justify-between px-5 py-4 rounded-2xl font-medium transition-all

${
isActive

?
"bg-[#3C83F6] text-white shadow-lg"

:

isDarkMode

?
"text-white hover:bg-[#374151]"

:

"text-[#50556B] hover:bg-white hover:shadow-md"

}

`;





return(


<aside

className={`
w-64 min-h-screen px-5 py-8

${
isDarkMode

?
"bg-[#111827]"

:

"bg-[#E5E7F6]"

}

`}

>


<div className="flex justify-center mb-12">

<div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3C83F6] to-[#735DFF] flex items-center justify-center">

<MdLocalMovies
className="text-white text-3xl"
/>

</div>

</div>






<nav className="flex flex-col gap-4">



<NavLink
to="/"
className={linkClass}
>

<div className="flex gap-3 items-center">

<FaHome/>

Home

</div>

</NavLink>






<NavLink
to="/watchlist"
onClick={protectedClick}
className={linkClass}
>

<div className="flex gap-3 items-center">

<FaList/>

Watchlist

</div>


<span>
{
isLoggedIn
?
watchlistCount
:
0
}
</span>


</NavLink>






<NavLink
to="/watching"
onClick={protectedClick}
className={linkClass}
>

<div className="flex gap-3 items-center">

<MdLocalMovies/>

Watching

</div>


<span>
{
isLoggedIn
?
watchingCount
:
0
}
</span>


</NavLink>






<NavLink
to="/favorites"
onClick={protectedClick}
className={linkClass}
>


<div className="flex gap-3 items-center">

<FaHeart/>

Favorites

</div>


<span>
{
isLoggedIn
?
favoriteCount
:
0
}
</span>


</NavLink>



</nav>



</aside>


);


}


export default Sidebar;