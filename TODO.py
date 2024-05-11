import os
#TODO: fix this code for now it have all the basic
def readTODOfile():
    todoFilePath = "/home/liran/Desktop/Files/Programs/TODO/TODO.txt"
    if(os.path.isfile(todoFilePath)):
        f = open(todoFilePath,'r+')
        content = f.readlines()
    else:
        f = open(todoFilePath, "w+")
        f.write("python TODO file\n")
        content = ["python TODO file\n"]
    return f,content

def scanFileForTODOs(filePath):
    TODOlines = []
    f = open(filePath,'r+')
    lines = f.readlines()
    for line in lines:
        if line.startswith("//TODO:"):
            TODOlines.append(line)
    return TODOlines

def scanForTODOs(rootPath,fileType):
    # scan for todo line in fileType : fileType .txt / .c  / .js
    scanfiles = []
    for root, dirs, files in os.walk(rootPath, topdown=False):
       for file in files:
           if file.endswith(fileType):
               todoLines = scanFileForTODOs(os.path.join(root, file))
               if len(todoLines) > 0:
                   path = os.path.join(root, file).removeprefix("./")
                   #    todLines is array of all //TODO: in file
                   #    path is the path of the file
                   fileObj = []
                   fileObj.append(file) 
                   fileObj.append(path)
                   fileObj.append(os.path.join(root, file))
                   fileObj.append(todoLines)
                   scanfiles.append(fileObj)
    return scanfiles

def pathBreaker(filePath):
    pathPart = filePath.split("/")
    return pathPart

def newTODOs(todos,Lines):
    newTODOs = []
    for todo in todos:
        todo_stripped = todo.strip()
        if todo_stripped not in Lines:
            newTODOs.append(todo_stripped)
    return newTODOs

def wrtieNewLines(lines,filename):
    with open(filename, 'a') as f:
        for line in lines:
            f.write(line)
    return

def updateFile(todoFilePath, updated_lines):
    with open(todoFilePath, 'w') as f:
        for line in updated_lines:
            f.write(line + "\n")

def updateTODOsFile(foundList,lineTest):
    # file.seek(0)
    linesToWrite = []
    lineTest = [line.strip() for line in lineTest]
    for item in foundList:
        writeLine = ""
        pathParts = pathBreaker(item[1])
        if item[0] in lineTest:
            line = lineTest.index(item[0])
            new_todos = newTODOs(item[3],lineTest)
            try:
                todo_start = todo_end = -1
                for i in range(line + 1, len(lineTest)):
                    if lineTest[i].startswith("//TODO:"):
                        if todo_start == -1:
                            todo_start = i
                        todo_end = i
                    else:
                        if todo_end != -1:
                            break  # Reached end of TODO block
                todo_end = todo_end if todo_end != -1 else len(lineTest)

                # Update the TODOs in lineTest
                updated_lines = lineTest[:todo_start] + new_todos + lineTest[todo_end:]
                # Write the updated lineTest back to the file
                updateFile(todoFilePath, updated_lines)
                break
            except:
                    print("Error updating file:", todoFilePath)
        else:
            for index,part in enumerate(pathParts):
                tabs = '\t' * index
                writeLine += tabs.expandtabs(2) + part + (":" if index != len(pathParts) - 1 else "") + "\n"
            for todo in item[3]:
                writeLine += ( '\t' * len(pathParts)).expandtabs(2) + todo
            linesToWrite.append(writeLine)

            todoFilePath = "/home/liran/Desktop/Files/Programs/TODO/TODO.txt"
            for line in linesToWrite:
                split_lines = line.split('\n')
                stripped_lines = [line.rstrip('\n') for line in split_lines]
                lineTest.extend(stripped_lines)
            wrtieNewLines(linesToWrite,todoFilePath)
            linesToWrite.clear()
    return

def main():
    file, lines = readTODOfile()
    cmd = ""
    directory = '.'
    while cmd.lower() != 'q':
        cmd = input("> ")
        # if cmd.lower() == "scan":
        #     print("Scanning...")
        #     founfFiles = scanForTODOs(".",".js")
        #     updateTODOsFile(founfFiles,lines)
        #     print("Done")
        

if __name__ == "__main__":
    main()
