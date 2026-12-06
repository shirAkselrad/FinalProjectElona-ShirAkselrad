//useInventory.js
//responsible for managing the inventory page data.
//handles filters, inventory updates and popups.

import { useState, useEffect, useCallback } from "react";
import {
  getFilterOptions,
  getInventory,
  getCategories,
  saveProductImgs,
} from "./inventoryReqs.js";
import { buildInventoryFilters } from "./inventory.js";

const initialFilters = {
  category: "All Categories",
  type: "All Types",
  status: "All Statuses",
  stock: "All Stock",
  search: "",
};

const initialOptions = {
  statusOptions: ["All Statuses"],
  stockOptions: ["All Stock"],
};

//update the selected filter
function updateFilter(setQuery, field, value) {
  setQuery((prev) => {
    const selected = typeof value === "function" ? value(prev[field]) : value;

    return {
      ...prev,
      [field]: selected,
      ...(field === "category" && { type: "All Types" }),
    };
  });
}

//prepare the filter update actions
function getFilterSetters(setQuery) {
  return {
    setCategory: (value) => updateFilter(setQuery, "category", value),
    setType: (value) => updateFilter(setQuery, "type", value),
    setStatus: (value) => updateFilter(setQuery, "status", value),
    setStock: (value) => updateFilter(setQuery, "stock", value),
    setSearchValue: (value) => updateFilter(setQuery, "search", value),
  };
}

//manage the inventory filters
function useInventoryFilters() {
  const [query, setQuery] = useState(initialFilters);
  const setters = getFilterSetters(setQuery);

  return {
    query,
    setters,
    searchValue: query.search,
    setSearchValue: setters.setSearchValue,
  };
}

//load the categories and filter options
function useInventorySettings(isManager) {
  const [categories, setCategories] = useState([]);
  const [options, setOptions] = useState(initialOptions);

  const refreshCategories = useCallback(() => {
    return getCategories(isManager, setCategories);
  }, [isManager]);

  useEffect(() => {
    refreshCategories();
    getFilterOptions(isManager, setOptions);
  }, [isManager, refreshCategories]);

  return {
    categories,
    ...options,
    getCategories: refreshCategories,
  };
}

//load the inventory according to the filters
function useInventoryList(isManager, query, refresh) {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      getInventory(isManager, query, setInventory);
    }, 300);

    return () => clearTimeout(timer);
  }, [isManager, query, refresh]);

  return { inventory, setInventory };
}

//update the selected product in the inventory array
function updateInventoryItem(setInventory, updatedProduct) {
  setInventory((prev) =>
    prev.map((product) =>
      product.product_id === updatedProduct.product_id
        ? { ...product, ...updatedProduct }
        : product,
    ),
  );
}

//manage the inventory update actions
function useInventoryActions(isManager, setInventory, refreshInventory) {
  function onSave(editedInv) {
    updateInventoryItem(setInventory, editedInv);
    refreshInventory();
  }

  function onRemove(invToRemove) {
    updateInventoryItem(setInventory, {
      product_id: invToRemove.product_id,
      status: invToRemove.status,
    });
    refreshInventory();
  }

  const onSaveImgs = (product_id, imgsData) =>
    saveProductImgs(product_id, imgsData, isManager);

  return { onSave, onRemove, onSaveImgs };
}

//manage the inventory popups and filters display
function useInventoryPopups(refreshInventory, refreshCategories) {
  const [showFilters, setShowFilters] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);

  function handleProductAdded() {
    setShowAddProduct(false);
    refreshInventory();
  }

  function handleCategoryAdded() {
    setShowAddCategory(false);
    refreshCategories();
  }

  return {
    showFilters,
    setShowFilters,
    showAddProduct,
    setShowAddProduct,
    showAddCategory,
    setShowAddCategory,
    handleProductAdded,
    handleCategoryAdded,
  };
}

//manage the inventory page
function useInventory(isManager) {
  const [refresh, setRefresh] = useState(0);
  const refreshInventory = () => setRefresh((prev) => prev + 1);
  const filterState = useInventoryFilters();
  const settings = useInventorySettings(isManager);
  const { inventory, setInventory } = useInventoryList(
    isManager,
    filterState.query,
    refresh,
  );
  const actions = useInventoryActions(
    isManager,
    setInventory,
    refreshInventory,
  );
  const popups = useInventoryPopups(refreshInventory, settings.getCategories);

  return {
    ...settings,
    ...filterState,
    ...actions,
    ...popups,
    inventory,
    filters: buildInventoryFilters(filterState, settings),
  };
}

export default useInventory;
