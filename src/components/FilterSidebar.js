import React from 'react';

const FilterSidebar = () => {
  const filterCategories = [
    { title: 'IDEAL FOR', options: ['Men', 'Women', 'Baby & Kids'] },
    { title: 'OCCASION', options: ['Formal', 'Casual', 'Party'] },
    { title: 'FABRIC', options: ['Cotton', 'Polyester', 'Silk'] },
    { title: 'SEGMENT', options: ['Luxury', 'Budget'] },
  ];

  return (
    <aside className="sidebar">
      <div className="customizable-option">
        <input type="checkbox" id="customizable" />
        <label htmlFor="customizable">CUSTOMIZABLE</label>
      </div>

      {filterCategories.map((filter, index) => (
        <div key={index} className="filter-group">
          <div className="filter-header">
            <h4>{filter.title}</h4>
            <span className="arrow">▼</span>
          </div>
          <p className="filter-status">All</p>
          {/* Detailed options hidden by default to keep DOM minimal */}
        </div>
      ))}
    </aside>
  );
};

export default FilterSidebar;
