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
