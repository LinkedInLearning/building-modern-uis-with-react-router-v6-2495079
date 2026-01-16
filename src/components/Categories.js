import { NavLink, Outlet } from "react-router-dom";
import { getCategories } from "../api"; // Fix 1: Import it only once

export default function Categories() {
  // Fix 2: Rename the variable to 'categories' so it doesn't 
  // clash with the function 'getCategories'
  const categories = getCategories();

  return (
    <div className="container">
      <h1>Session Categories</h1>

      <ul className="categories">
        {categories.map((cat) => (
          <li key={cat.id}>
            <NavLink
              className={({ isActive }) =>
                isActive ? "category-active" : null
              }
              to={cat.id}
            >
              {cat.name}
            </NavLink>
          </li>
        ))}
      </ul>
      {/* This Outlet is necessary to show the child Category component */}
      <Outlet />
    </div>
  );
}