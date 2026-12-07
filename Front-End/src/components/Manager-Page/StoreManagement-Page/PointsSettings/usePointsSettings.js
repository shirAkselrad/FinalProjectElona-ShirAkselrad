//usePointsSettings.js
//responsible for managing the loyalty points settings state.
//handles loading, validation and saving of the points settings.

import { useState, useEffect } from "react";
import { validatePointsSettings } from "./pointsSettings";
import {
  getPointsSettingsReq,
  updatePointsSettingsReq,
} from "./pointsSettingsReqs.js";

const initialSettings = {
  min_order_price: 0, //the min order price which needs to be paid for using the points
  earning_percentage: 0, //the amount of percentage the user can earn points
  max_redemption_percentage: 0, //the the percentage price the user can use the point
};

//getting the points settings
async function getPointsSettings(setSettings, setOriginalSettings, setPopup) {
  try {
    const data = await getPointsSettingsReq();
    console.log("Points settings response:", data);
    //getting the original settings
    if (data.success && data.settings) {
      setSettings(data.settings);
      setOriginalSettings(data.settings);
    }
  } catch (error) {
    console.error("Error getting points settings: ", error);
    setPopup({
      type: "error",
      message: "Couldn't load points settings.",
    });
  }
}

//saving the updated settings
function changePointsSettings(field, value, settings, setSettings, setErrors) {
  const updatedSettings = {
    ...settings,
    [field]: value,
  };
  setSettings(updatedSettings);
  //in case there are errors
  setErrors(validatePointsSettings(updatedSettings));
}

//updating the points settings
async function updatePointsSettings(settings, setOriginalSettings, setPopup) {
  try {
    //updating a new points settings
    const data = await updatePointsSettingsReq(settings);
    if (data.success) {
      //changing the original settings to be the new ones
      setOriginalSettings({ ...settings });
      setPopup({
        type: "success",
        message: "Points settings updated successfully!",
      });
    } else throw new Error("Couldn't update points settings");
  } catch (error) {
    console.error("Error updating points settings: ", error);
    setPopup({
      type: "error",
      message: "Couldn't update points settings.",
    });
  }
}

//validating and saving the updated points settings
async function savePointsSettings(
  settings,
  setErrors,
  setOriginalSettings,
  setPopup,
) {
  //in case there is any error
  const validationErrors = validatePointsSettings(settings);
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }
  setErrors({});
  await updatePointsSettings(settings, setOriginalSettings, setPopup);
}

//checking if the original points settings have changed
function checkChanges(settings, originalSettings) {
  return (
    originalSettings !== null &&
    (Number(settings.min_order_price) !==
      Number(originalSettings.min_order_price) ||
      Number(settings.earning_percentage) !==
        Number(originalSettings.earning_percentage) ||
      Number(settings.max_redemption_percentage) !==
        Number(originalSettings.max_redemption_percentage))
  );
}

//checking if the save button should be disabled
function getPointsSettingsStatus(settings, originalSettings) {
  //checkin if the form is valid
  const isValid = Object.keys(validatePointsSettings(settings)).length === 0;
  //if there is no change in the original points settings the saving button stays disabled
  const hasChanges = checkChanges(settings, originalSettings);
  const isSavedDisabled = !isValid || !hasChanges;

  console.log({
    settings,
    originalSettings,
    isValid,
    hasChanges,
    isSavedDisabled,
    validationErrors: validatePointsSettings(settings),
  });
  return isSavedDisabled;
}

//managing the points settings state and operations
export default function usePointsSettings() {
  const [settings, setSettings] = useState({ ...initialSettings });
  const [errors, setErrors] = useState({});
  const [popup, setPopup] = useState(null);
  const [originalSettings, setOriginalSettings] = useState(null); //before changing

  //loading the points settings
  useEffect(() => {
    getPointsSettings(setSettings, setOriginalSettings, setPopup);
  }, []);
  //saving the updated settings
  const handleChange = (field, value) =>
    changePointsSettings(field, value, settings, setSettings, setErrors);
  //saving the updated points settings
  const handleSave = async () =>
    savePointsSettings(settings, setErrors, setOriginalSettings, setPopup);
  const isSavedDisabled = getPointsSettingsStatus(settings, originalSettings);
  return {
    settings,
    errors,
    popup,
    setPopup,
    handleChange,
    handleSave,
    isSavedDisabled,
  };
}
