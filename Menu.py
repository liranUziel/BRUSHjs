import curses

menu = ["Add", "Mark as done", "Scan", "Print", "Quit"]

def print_menu(stdscr, selected_row_idx):
    stdscr.clear()
    h, w = stdscr.getmaxyx()
    
    for idx, option in enumerate(menu):
        x = 1
        y = h//2 - len(menu)//2 + idx
        if idx == selected_row_idx:
            stdscr.attron(curses.color_pair(1))
            stdscr.addstr(y, x, "[ * ] " + option.ljust(w-6))
            stdscr.attroff(curses.color_pair(1))
        else:
            stdscr.addstr(y, x, "[   ] " + option.ljust(w-6))
    
    stdscr.refresh()

def main(stdscr):
    curses.curs_set(0)
    curses.init_pair(1, curses.COLOR_BLACK, curses.COLOR_WHITE)
    curses.use_default_colors()
    
    current_row = 0
    
    print_menu(stdscr, current_row)
    
    while True:
        key = stdscr.getch()
        
        if key == curses.KEY_UP:
            current_row = max(0, current_row - 1)
        elif key == curses.KEY_DOWN:
            current_row = min(len(menu) - 1, current_row + 1)
        elif key in [ord('q'), ord('Q')]:
            current_row = len(menu) - 1  # Select Quit option
        elif key in [ord('a'), ord('A')]:
            current_row = 0  # Select Add option
        elif key in [ord('m'), ord('M')]:
            current_row = 1  # Select Mark as done option
        elif key in [ord('s'), ord('S')]:
            current_row = 2  # Select Scan option
        elif key in [ord('p'), ord('P')]:
            current_row = 3  # Select Print option
        elif key in [curses.KEY_ENTER, 10, 13]:
            if current_row == len(menu) - 1:
                break  # Quit the menu
            else:
                stdscr.clear()
                stdscr.addstr(0, 0, "Selected option: " + menu[current_row])
                stdscr.refresh()
                stdscr.getch()  # Wait for user input to continue displaying menu
                stdscr.clear()
                print_menu(stdscr, current_row)
        
        print_menu(stdscr, current_row)

curses.wrapper(main)
