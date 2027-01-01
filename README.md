# RN Recipe App

A React Native recipe book for iOS and Android. Browse recipes, filter them by type, and add, view, edit or delete your own, with an optional photo. Everything is saved on the device and survives an app restart.

| Login | Recipes | Filter | Detail | Edit | Profile |
|:-:|:-:|:-:|:-:|:-:|:-:|
| <img width="300" alt="android-login" src="https://github.com/user-attachments/assets/2115c70d-b259-41a2-ac50-94c6a8ed53e9" /> | <img width="300" alt="android-list" src="https://github.com/user-attachments/assets/2ec1c63d-c548-4bbd-bcf8-a8eff3bf38e5" /> | <img width="300" alt="android-filter" src="https://github.com/user-attachments/assets/eb207529-78f3-489b-ae1c-7fdafbc91319" /> | <img width="300" alt="android-detail" src="https://github.com/user-attachments/assets/059451d5-ae64-470d-b35e-c608d7eefcfb" /> | <img width="300" alt="android-form" src="https://github.com/user-attachments/assets/f6aaef8f-8969-4e04-b515-ce19f985de84" /> | <img width="300" alt="android-profile" src="https://github.com/user-attachments/assets/ac4274dd-9885-49de-85da-e1c0de693849" /> |

  
## Features

 
| Requirement | File |
| ----------------------------------------------------- | ------------------------------------------------------------------- |
| Recipe types loaded from a local `recipetypes.json` | `src/data/recipetypes.json`, `src/services/RecipeTypeService.js` |
| Recipe list filtered by type with a Picker | `src/screens/RecipeListScreen.js`, `src/components/TypeSelect.js` |
| Sample recipes on first launch | `src/data/sampleRecipes.js` (8 Malaysian recipes) |
| Add a recipe (photo, title, type, ingredients, steps) | `src/screens/RecipeFormScreen.js`, `src/hooks/useRecipeForm.js` |
| Recipe detail, edit and delete | `src/screens/RecipeDetailScreen.js` |
| Data kept across restarts | Redux Persist on AsyncStorage, photos in the app's documents folder |
| iOS and Android | Tested on the iPhone 17 simulator and an Android emulator |
| Redux | Redux Toolkit with an entity adapter |
| Hooks | Function components throughout, plus custom hooks in `src/hooks/` |

  
 
## Requirements


- Node 22.11 or newer
-  **iOS:** macOS with Xcode, plus Ruby and Bundler for CocoaPods
-  **Android:** Android Studio with an emulator or device, and JDK 17
- The React Native [environment setup](https://reactnative.dev/docs/set-up-your-environment) for your platform

  

## Getting started
  
```sh
git  clone  https://github.com/safadhildev/rnRecipeApp.git
cd  rnRecipeApp
npm  ci
```

### iOS  
```sh
bundle  install
cd  ios && bundle  exec  pod  install && cd  ..
npm  run  ios
```

  
### Android
```sh
npm  run  android
```

`npm run ios` and `npm run android` start Metro if it isn't already running. To start it on its own, run `npm start`.

  

## Tech stack
- React Native 0.89 (New Architecture, Hermes) and React 19, in plain JavaScript
- Redux Toolkit, React Redux and Redux Persist with AsyncStorage
- React Navigation 7: a native stack, plus bottom tabs with a custom tab bar
-  `@react-native-picker/picker` for the recipe type filter and field
-  `react-native-image-picker` for the camera and photo library, and `@dr.pogodin/react-native-fs` to store photos
-  `react-native-svg` with `iconoir-react-native` for icons

  


## How it works

  

### Data

  

-  **Models:**  `Recipe`, `Ingredient` and `RecipeType` are small classes with `fromJSON` / `toJSON`. `Recipe` also has `normalize()`, which trims the title and drops blank rows, and `validate()`, which checks the title, type, ingredients and steps.

-  **Store:** Redux holds only plain JSON, in an entity adapter sorted newest first.

-  **Recipe types:** read from `recipetypes.json` through `RecipeTypeService` when the app starts. They aren't persisted, so editing the JSON file updates the list.

-  **Persistence:** Redux Persist saves only the `recipes` slice to AsyncStorage. On first launch the slice starts with the sample recipes. After that, the saved data replaces them.

  

### Photos

  

1. Picking a photo gives a temporary file.

2. When the recipe is saved, `ImageStorageService.commitImage` copies it into `Documents/recipe-images/`, and the recipe stores only the file name. The full path is rebuilt when the photo is shown, so it still works after iOS changes the app's container path.

3. Replacing or removing a photo deletes the old file, and deleting a recipe deletes its photo. Leaving the form without saving deletes any photo picked in it.

4. A recipe without a photo, or whose photo file is missing, shows the placeholder illustration.

  

### Screens

-  **List:** a grid that fits 2 to 6 columns depending on the screen width, with a type filter, empty states and an "End of list" footer.
-  **Form:** used for both new and edit. Errors show inline under each field after the first Save tap and clear as you fix them. Saving a new recipe opens its detail screen; saving an edit goes back to it.
-  **Detail:** the photo at the top with the recipe on a sheet below it, ingredient and step counts, and Ingredients / Steps tabs. Delete asks for confirmation first.
-  **Profile:** recipe and type counts, and the app version.

## Design credits

The UI was inspired by the [Recipely – Food Recipe Mobile App UI Kit](https://www.figma.com/community/file/1160186880726418317/free-recipely-food-recipe-mobile-app-ui-kit), a free kit on Figma Community. This app adapts its card layout and pill tab bar with its own lime accent (`#B5E07C`), colours, screens and copy. Icons are from [Iconoir](https://iconoir.com), and the rec