export const wtGetRightsPathFromLocation = (loc) => {

  // If not valid location object then skip
  if (!loc || !loc.pathname || !loc.hash) {
    return "";
  }

  // Init with path name
  let temp = loc.pathname.substring(1);

  // If hash is add
  if (0 === loc.hash.indexOf('#add:')) {
    temp += "/add";
  }
  // If hash is edit
  else if (0 === loc.hash.indexOf('#edit:')) {
    temp += "/update";
  }
  // If hash is view
  else if (0 === loc.hash.indexOf('#view:')) {
    temp += "/view";
  }
  // If hash is not defined then consider it as list
  else {
    temp += "/list";
  }

  // Now change it to our rights path format
  temp = temp.replace(/\//g, ".");
  temp = temp.replace(/-/g, "_");

  return temp;
};
