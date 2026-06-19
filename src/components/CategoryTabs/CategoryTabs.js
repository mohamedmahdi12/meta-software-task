import { memo } from 'react';
import Button from '../Button/Button';
import './CategoryTabs.css';

const CategoryTabs = memo(function CategoryTabs({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  const tabs = ['all', ...categories];

  return (
    <div className="category-tabs">
      {tabs.map((category) => (
        <Button
          key={category}
          active={activeCategory === category}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </Button>
      ))}
    </div>
  );
});

export default CategoryTabs;
