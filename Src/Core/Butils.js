/**
* BrushJS Utility Functions
*/ 


/**
 * Reads a function's arguments in either of two forms:
 *   circle(200, 200, 50, { stroke: "red" })        -> by position
 *   circle({ x: 200, y: 200, r: 50 }, { stroke: "red" })  -> as one object
 *
 * @param {Array} args   the arguments the function got (its ...args)
 * @param {string[]} names  the name of each positional argument, in order, e.g. ['x', 'y', 'r']
 * @returns {{ values: object, options: object }}  values by name, and the options object ({} if none)
 */
export function readArgs(args, names) {
  if (typeof args[0] === 'object' && args[0] !== null && !Array.isArray(args[0])) {
    return { values: args[0], options: args[1] ?? {} };
  }
  const values = Object.fromEntries(names.map((name, i) => [name, args[i]]));
  return { values, options: args[names.length] ?? {} };
}

const CSS_KEYWORDS = ["inherit", "initial", "unset", "revert", "revert-layer"];

export function isValidCSSColor(str) {
  if (CSS_KEYWORDS.includes(str.trim().toLowerCase())) return false;  
  const dummy = new Option().style;
  dummy.color = str;
  return dummy.color !== '';
}

export function isValidHexColor(str) {
  return /^#([0-9A-F]{3}){1,2}$/i.test(str);
}

export function isValidColorArray(arr) {
  if (!Array.isArray(arr)) return false;
  
  switch (arr.length) {
    // Gray scale
    case 1:
      // Gray scale
      if (!Number.isFinite(arr[0])) return false;
      return arr[0] >= 0 && arr[0] <= 255;
    case 2:
      // Gray scale with alpha
      if (!Number.isFinite(arr[0]) || !Number.isFinite(arr[1])) return false;
      if (arr[0] < 0 || arr[0] > 255) return false;
      if (arr[1] < 0 || arr[1] > 255) return false;
      return true;
    case 3:
      for(let i = 0; i < 3; i++) {
        if (!Number.isFinite(arr[i]) || arr[i] < 0 || arr[i] > 255) return false;
      }
      return true;
    case 4:
      // RGBA
      for(let i = 0; i < 4; i++) {
        if (!Number.isFinite(arr[i]) || arr[i] < 0 || arr[i] > 255) return false;
      }
      return true;
    default:
      return false;
  }
}

export function parseColorArgs(args){
   const argc = args.length;
   switch (argc) {
    case 1:
      if (Array.isArray(args[0]) && isValidColorArray(args[0])) {
        return { type: 'array', value: args[0] };
      }
      if (typeof args[0] === "string") {
        if (isValidCSSColor(args[0])) {
          return { type: 'css', value: args[0] };
        } else if (isValidHexColor(args[0])) {
          return { type: 'hex', value: args[0] };
        }
      }
      if (Number.isFinite(args[0])) {
        if(args[0] >= 0 && args[0] <= 255) {
          return { type: 'number', value: [args[0]] };
        }
      }
      return null;
    case 2:
    case 3:
    case 4:
      if (isValidColorArray(args)) {
          return { type: 'array', value: args };
        }
      return null;
    default:
      return null;
   }


}

