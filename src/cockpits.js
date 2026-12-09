// The four cockpits of cockpit-gen as ships: each cockpit IS one ship with one fixed hull. Her glass from outside matches
// her cockpit from inside. Ids and names are the ones cockpit-gen, and every game on it, use; a game joins the two
// kits by these ids (ship-gen never imports cockpit-gen, and cockpit-gen never imports ship-gen).
// Her hull is HULLS[hull] in ship.js; build her with buildShip({ cockpit: id }).

/** cockpit id: name (a navy-style designation: the type's letters and her length in metres), type (spelled out), her role (cockpit style), her hull, how long she is in metres, her lines, glass and door (the door kinds cockpit-gen's boarding draws). */
export const COCKPITS = {
  cockpit1: { name: "PC-17", type: "PATROL CRAFT", role: "civilian", hull: "civix", len: 17.7, family: "round", glass: "bubble", door: "plug" },
  cockpit6: { name: "DE-32", type: "DESTROYER ESCORT", role: "utility", hull: "takoma", len: 32.3, family: "straight", glass: "bomber", door: "blast" },
  cockpit4: { name: "FF-37", type: "FRIGATE", role: "military", hull: "silvrado", len: 37.4, family: "round", glass: "bands", door: "iris" },
  cockpit5: { name: "PG-27", type: "PATROL GUNBOAT", role: "luxury", hull: "aurum", len: 27.4, family: "straight", glass: "raked", door: "double" },
};
