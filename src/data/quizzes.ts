/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quiz } from "../types";

export const quizzes: Quiz[] = [
  {
    id: "lecture-1",
    title: "Lecture 1 — Computer Basics & Windows Essentials",
    icon: "🖥️",
    timeLimitMinutes: 15,
    questions: [
      // ── EASY ──
      {
        difficulty: "easy",
        question: "Which hardware component acts as the permanent storage house for all your photos, movies, and software files?",
        options: ["RAM", "CPU", "Hard Drive / SSD", "Motherboard"],
        correct: 2,
        rationale: "Hard drives and SSDs are built specifically for permanent, long-term storage of all your files and programs."
      },
      {
        difficulty: "easy",
        question: "What is the fundamental job of an Operating System like Windows 10?",
        options: [
          "To clean the physical computer dust automatically",
          "To act as a bridge that manages hardware and lets apps talk to the user",
          "To increase internet data speed",
          "To charge the laptop battery"
        ],
        correct: 1,
        rationale: "Operating systems act as the translator between hardware and user software, managing everything running on the machine."
      },
      {
        difficulty: "easy",
        question: "Which of the following is strictly an INPUT device?",
        options: ["Monitor", "Speakers", "Printer", "Mouse"],
        correct: 3,
        rationale: "The mouse only sends data INTO the PC; it doesn't output anything to the user."
      },
      {
        difficulty: "easy",
        question: "What happens to the data stored in RAM when you completely turn off your computer?",
        options: [
          "It moves safely to the Hard Drive",
          "It gets permanently saved on the desktop",
          "It is completely wiped clean and reset",
          "It gets encrypted with a temporary password"
        ],
        correct: 2,
        rationale: "RAM is volatile memory — it requires continuous power and empties completely when the computer is turned off."
      },
      {
        difficulty: "easy",
        question: "Which standard keyboard shortcut is universally used to copy selected text or files?",
        options: ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + Z"],
        correct: 1,
        rationale: "Ctrl + C copies selected content to the clipboard. Ctrl + X cuts, and Ctrl + V pastes."
      },
      {
        difficulty: "easy",
        question: "Where do deleted files go immediately after you delete them from your Windows desktop?",
        options: ["System32 folder", "Google Drive Cloud", "Recycle Bin", "Downloads Folder"],
        correct: 2,
        rationale: "The Recycle Bin temporarily holds deleted local files, giving you a chance to restore them."
      },
      {
        difficulty: "easy",
        question: "Which component is known as the 'Brain of the Computer' because it processes every command?",
        options: ["RAM", "CPU", "Power Supply Unit (PSU)", "Graphics Card"],
        correct: 1,
        rationale: "The CPU (Central Processing Unit) handles execution of all arithmetic and logic instructions."
      },
      // ── MEDIUM ──
      {
        difficulty: "medium",
        question: "If you accidentally delete a whole sentence while typing, which shortcut instantly brings it back?",
        options: ["Ctrl + Y", "Ctrl + Shift + T", "Ctrl + Z", "Windows Key + V"],
        correct: 2,
        rationale: "Ctrl + Z is the universal Undo shortcut — it reverses your last action."
      },
      {
        difficulty: "medium",
        question: "You downloaded a file from the internet but didn't choose a save location. Where should you look first?",
        options: ["Documents Library", "Downloads Folder", "C: Drive System Files", "Desktop Directory"],
        correct: 1,
        rationale: "Web browsers automatically send downloaded files to the Downloads folder by default."
      },
      {
        difficulty: "medium",
        question: "What does a file extension like '.docx' tell the operating system?",
        options: [
          "The exact size of the file in Megabytes",
          "That the file is a Microsoft Word text document",
          "The date and time the file was created",
          "That the file contains a virus"
        ],
        correct: 1,
        rationale: "Extensions tell the OS which app is needed to open the file. '.docx' means Microsoft Word format."
      },
      {
        difficulty: "medium",
        question: "Which shortcut instantly hides all open windows and shows your clean Desktop?",
        options: ["Alt + F4", "Ctrl + Shift + Esc", "Windows Key + D", "Ctrl + Alt + Tab"],
        correct: 2,
        rationale: "Windows + D minimizes all open windows simultaneously, revealing the Desktop."
      },
      {
        difficulty: "medium",
        question: "Why is an SSD preferred over an HDD for running Windows?",
        options: [
          "It has spinning magnetic plates that make cool sounds",
          "It uses microchips to load files and apps much faster",
          "It uses less internet data while browsing",
          "It physically takes up less space on your real desk"
        ],
        correct: 1,
        rationale: "SSDs use flash memory chips with no moving parts, making them significantly faster than HDDs."
      },
      {
        difficulty: "medium",
        question: "Which shortcut opens the emoji and symbols panel in any Windows text box?",
        options: ["Ctrl + E", "Windows Key + . (Period)", "Alt + Spacebar", "Shift + F5"],
        correct: 1,
        rationale: "Windows Key + Period (.) opens the system emoji picker anywhere you can type."
      },
      {
        difficulty: "medium",
        question: "What type of device is a physical desktop monitor?",
        options: ["Storage Device", "Input Device", "Output Device", "Processing Device"],
        correct: 2,
        rationale: "A monitor projects visuals outward to the user — it receives signals and displays them, making it an output device."
      },
      // ── HARD ──
      {
        difficulty: "hard",
        question: "Your browser freezes completely and clicking 'X' does nothing. What is the quickest fix?",
        options: [
          "Press Windows Key + D to log out",
          "Open Task Manager with Ctrl + Shift + Esc and click 'End Task'",
          "Unplug the keyboard and plug it back in",
          "Hold the physical power button for 10 seconds"
        ],
        correct: 1,
        rationale: "Task Manager lets you force-kill individual frozen apps without crashing the whole PC."
      },
      {
        difficulty: "hard",
        question: "You need a cropped screenshot of only a small area on your screen. Which shortcut should you use?",
        options: [
          "Windows Key + Print Screen",
          "Ctrl + Alt + Delete",
          "Windows Key + Shift + S",
          "Alt + Print Screen"
        ],
        correct: 2,
        rationale: "Windows + Shift + S triggers the Snipping Tool region selector to capture exactly the area you want."
      },
      {
        difficulty: "hard",
        question: "While typing, you want to move your cursor one full word backward at a time. How?",
        options: [
          "Hold Shift and press Left Arrow",
          "Hold Ctrl and press Left Arrow",
          "Hold Alt and press Backspace",
          "Double-click the spacebar"
        ],
        correct: 1,
        rationale: "Ctrl + Arrow keys jump the cursor an entire word at a time, speeding up text navigation."
      },
      {
        difficulty: "hard",
        question: "What is the fundamental difference between the CPU and RAM during active computer use?",
        options: [
          "CPU stores the OS permanently; RAM executes files",
          "CPU calculates and runs instructions; RAM temporarily holds active apps and data",
          "CPU manages cooling fans; RAM handles screen colors",
          "CPU connects to the internet; RAM connects to the power supply"
        ],
        correct: 1,
        rationale: "The CPU computes instructions. RAM is the temporary workspace holding open apps and data for fast access."
      },
      {
        difficulty: "hard",
        question: "What happens if you delete a desktop shortcut that points to a folder in your Documents library?",
        options: [
          "The underlying project data in Documents is permanently lost",
          "Only the shortcut pointer is deleted; the real folder stays safe in Documents",
          "Windows automatically backs up the folder to the cloud",
          "The hard drive becomes corrupted"
        ],
        correct: 1,
        rationale: "A shortcut is just a pointer. Deleting it removes only the link — the actual folder remains in its original location."
      },
      {
        difficulty: "hard",
        question: "Which Windows 10 feature snaps a window to fill exactly the left or right half of the screen?",
        options: ["Action Center Dock", "Virtual Desktop Control", "Snap Assist", "Task Bar Hub"],
        correct: 2,
        rationale: "Snap Assist activates when you drag a window to the screen edge, perfectly splitting your workspace in half."
      }
    ]
  },
  {
    id: "lecture-2",
    title: "Lecture 2 — Level Up: Advanced Computer Skills",
    icon: "⚡",
    timeLimitMinutes: 30,
    questions: [
      {
        difficulty: "easy",
        question: "Which of the following file extensions indicates that the file is a standard picture or image?",
        options: [".mp3", ".xlsx", ".png", ".pdf"],
        correct: 2,
        rationale: ".png (Portable Network Graphics) is a standard format for image/picture files."
      },
      {
        difficulty: "easy",
        question: "What is the main purpose of compression formats like .zip or .rar files?",
        options: [
          "To run anti-virus scans on hidden folders",
          "To shrink the file size of large data so it is easier to email or transfer",
          "To permanently delete duplicate photos from the desktop",
          "To convert a text document into a video file"
        ],
        correct: 1,
        rationale: "File compression reduces total file size, packaging files together for faster transfers and saves storage."
      },
      {
        difficulty: "easy",
        question: "If you want to change your desktop background wallpaper or switch to Dark Mode in Windows 10, which system menu should you open?",
        options: ["Task Manager", "Personalization Settings", "File Explorer Properties", "Disk Management"],
        correct: 1,
        rationale: "Windows Personalization Settings handle background modifications, desktop themes, lock screens, and accent colors."
      },
      {
        difficulty: "easy",
        question: "What happens when you use the keyboard shortcut 'Ctrl + F' inside a web browser or a large PDF document?",
        options: [
          "It closes the application immediately",
          "It opens a search bar to find a specific word or phrase on that page",
          "It forces the page to reload from scratch",
          "It toggles the screen into full-screen mode"
        ],
        correct: 1,
        rationale: "Ctrl + F triggers the system or browser search bar to find specific text on the active page."
      },
      {
        difficulty: "easy",
        question: "Which file extension represents a portable document format that preserves the exact layout of text and images, making it easy to read on any device?",
        options: [".txt", ".exe", ".pdf", ".html"],
        correct: 2,
        rationale: "PDF preserves formatting, layouts, and fonts exactly so that documents look identical on any computer or mobile device."
      },
      {
        difficulty: "easy",
        question: "What does the 'Storage Sense' feature in Windows 10 do when it is turned on?",
        options: [
          "It automatically buys more cloud storage space for you",
          "It monitors your system and automatically clears out temporary clutter and cache files",
          "It prevents files from being deleted accidentally",
          "It increases your physical RAM speed"
        ],
        correct: 1,
        rationale: "Storage Sense monitors the drive and automatically purges temporary setup files, browser caches, and items in the Recycle Bin to free up space."
      },
      {
        difficulty: "easy",
        question: "Which option should you choose if you want to completely remove a software application from your computer so it stops using storage space?",
        options: [
          "Right-click the desktop shortcut icon and select 'Delete'",
          "Move the app folder into the Documents library",
          "Go to Settings > Apps > Apps & Features, and click 'Uninstall'",
          "Rename the file extension to .txt"
        ],
        correct: 2,
        rationale: "Uninstalling removes all application files, settings, and registry entries, freeing up storage. Simply deleting a shortcut only removes the pointer."
      },
      {
        difficulty: "easy",
        question: "Which standard button in Windows 10 safely lists all available Wi-Fi networks and Bluetooth connections in the bottom right corner of the taskbar?",
        options: ["Start Menu", "Action Center / Notification Area", "File Explorer", "Control Panel Search"],
        correct: 1,
        rationale: "The Action Center / Notification Area (system tray) lists quick toggles for internet connection, audio, and bluetooth settings."
      },
      {
        difficulty: "medium",
        question: "You are working with multiple open browser tabs, and you accidentally close the exact tab you were reading. Which shortcut brings it back instantly?",
        options: ["Ctrl + T", "Ctrl + Shift + T", "Ctrl + H", "Alt + Left Arrow"],
        correct: 1,
        rationale: "Ctrl + Shift + T is the browser shortcut to reopen the most recently closed tab."
      },
      {
        difficulty: "medium",
        question: "What is the direct benefit of using a browser's \"Incognito\" or \"Private Browsing\" window?",
        options: [
          "It hides your physical location from internet service providers completely",
          "It protects your computer from downloading viruses",
          "It prevents your local device from saving your browsing history, search history, and cookies",
          "It doubles your downloading speed for large video files"
        ],
        correct: 2,
        rationale: "Incognito mode keeps searches, browsing history, and cookies from being saved locally on your computer."
      },
      {
        difficulty: "medium",
        question: "You want to rename a file inside a folder quickly without right-clicking it and searching through the menu. Which function key on your keyboard acts as the global shortcut to rename?",
        options: ["F1", "F2", "F5", "F11"],
        correct: 1,
        rationale: "F2 triggers renaming mode for any selected file or folder in Windows."
      },
      {
        difficulty: "medium",
        question: "When organizing files in File Explorer, what happens if you select a file, hold the 'Shift' key down, and press the 'Delete' key?",
        options: [
          "The file is sent to the Recycle Bin with a high-priority tag",
          "The file is permanently deleted immediately, skipping the Recycle Bin entirely",
          "The file is duplicated into a secondary backup folder",
          "The file is hidden from standard view but remains on the drive"
        ],
        correct: 1,
        rationale: "Holding Shift during deletion bypasses the Recycle Bin completely, deleting the file permanently."
      },
      {
        difficulty: "medium",
        question: "Which standard Windows shortcut allows you to quickly cycle through and switch between all your currently active, open software windows?",
        options: ["Windows Key + L", "Ctrl + Shift + Esc", "Alt + Tab", "Ctrl + F4"],
        correct: 2,
        rationale: "Alt + Tab displays an overlay allowing you to quickly switch active application focus."
      },
      {
        difficulty: "medium",
        question: "If you frequently visit a specific study website every day, what is the best way to save it in your web browser so you can open it with a single click in the future?",
        options: [
          "Copy the link into a new Notepad file on the desktop",
          "Add the webpage to your browser's \"Bookmarks\" or \"Favorites\" bar",
          "Keep that specific browser window open forever and never shut down the PC",
          "Take a screenshot of the homepage and save it as a .png image"
        ],
        correct: 1,
        rationale: "Bookmarks or Favorites bar allows quick access to saved URLs without typing them again."
      },
      {
        difficulty: "medium",
        question: "What is the fundamental difference between a regular folder and a compressed (.zip) folder?",
        options: [
          "Regular folders can only hold text files, while .zip folders hold everything",
          "Regular folders occupy active RAM space, while .zip folders sit on the hard drive",
          "A .zip folder packs files tightly together to occupy less storage space and acts as a single file container for easy sharing",
          "A .zip folder encrypts files so they can never be modified again"
        ],
        correct: 2,
        rationale: ".zip archives bundle and compress multiple files into a single, smaller container, making files easier to store and transfer."
      },
      {
        difficulty: "medium",
        question: "Where can you quickly check your computer's exact technical specifications, such as the processor type (CPU) and total installed RAM memory?",
        options: [
          "Inside the Recycle Bin properties",
          "By going to Settings > System > About",
          "Inside the web browser settings panel",
          "By opening the Task Manager performance tab only when the PC is lagging"
        ],
        correct: 1,
        rationale: "The 'About' page in Windows System Settings displays device hardware details, CPU type, installed RAM, and OS details."
      },
      {
        difficulty: "medium",
        question: "Which file extension represents an \"Executable\" file used to launch software installation wizards on a Windows operating system?",
        options: [".zip", ".exe", ".bat", ".sys"],
        correct: 1,
        rationale: ".exe stands for executable file, containing instructions to run application code on Windows."
      },
      {
        difficulty: "hard",
        question: "You want to copy a set of files from your laptop to an external USB flash drive. What is the safest way to remove the USB drive once the transfer is finished?",
        options: [
          "Pull it out quickly while the laptop is still running normally",
          "Click the \"Safely Remove Hardware and Eject Media\" icon in the taskbar tray, wait for the confirmation message, then pull it out",
          "Close the lid of the laptop to put it to sleep, then pull the drive out",
          "Delete the folder shortcut from the desktop before disconnecting the wire"
        ],
        correct: 1,
        rationale: "Ejecting the drive ensures all caching data is written, preventing file system corruption on the USB drive."
      },
      {
        difficulty: "hard",
        question: "What is a \"File Path\" (e.g., C:\\Users\\Sis\\Documents\\Projects\\Lecture2.pdf) in a computer system?",
        options: [
          "A script that executes a software program automatically",
          "The physical weight of the storage device inside the machine",
          "The exact step-by-step route and location where a specific file is stored inside the drive directory structure",
          "An internet web address used to download system wallpapers"
        ],
        correct: 2,
        rationale: "A file path traces the exact nested directories where a file is saved on your storage drive."
      },
      {
        difficulty: "hard",
        question: "You have opened 5 different instances of File Explorer, a Word document, and a browser window. You want to see an organized overview of every single active window on a timeline grid. Which shortcut should you use?",
        options: ["Windows Key + Tab (Task View)", "Ctrl + Alt + Delete", "Alt + F4", "Windows Key + E"],
        correct: 0,
        rationale: "Windows + Tab launches Task View, displaying an overview of all open application windows."
      },
      {
        difficulty: "hard",
        question: "What is the distinct advantage of using the \"Clear Browsing Data\" tool periodically inside Google Chrome or Microsoft Edge?",
        options: [
          "It speeds up your actual router's fiber-optic internet connection bandwidth",
          "It frees up storage space on your hard drive by removing old cached images and files that web pages left behind",
          "It automatically updates all your stored passwords to more secure versions",
          "It repairs corrupted operating system files automatically"
        ],
        correct: 1,
        rationale: "Web browsers cache data that accumulates over time. Clearing browser data frees up space and resolves website load issues."
      },
      {
        difficulty: "hard",
        question: "If a specific folder contains hundreds of images mixed with text files, how can you rearrange the view instantly so all the largest files appear at the top of the screen?",
        options: [
          "Manually drag each file into a separate new directory",
          "Change the File Explorer view type to \"Details\" and click on the \"Size\" column header",
          "Rename all text documents to make them alphabetical",
          "Right-click the blank space and choose Sort By > Date Modified"
        ],
        correct: 1,
        rationale: "Details view organizes files in a list with columns like Name, Date, Type, and Size; clicking the Size header sorts them by size."
      },
      {
        difficulty: "hard",
        question: "Which advanced system panel allows you to view which background apps are actively consuming your network data, memory resources, and battery power right now?",
        options: ["Device Manager", "Task Manager (Processes/Performance Tab)", "Disk Cleanup Utility", "System Configuration (msconfig)"],
        correct: 1,
        rationale: "Task Manager monitors active software processes, memory usage, CPU load, and network/power diagnostics."
      },
      {
        difficulty: "hard",
        question: "What happens behind the scenes when you create a desktop \"Shortcut\" icon for a massive game or application that is installed deep inside your Program Files?",
        options: [
          "Windows duplicates the entire application folder onto the desktop, using double the storage space",
          "The computer creates a tiny pointer file (less than 1 KB) that simply tells the operating system where the original application is located",
          "The application runs slower because it has to fetch files from two different locations",
          "The original application is automatically uninstalled from the main drive"
        ],
        correct: 1,
        rationale: "Shortcuts are very small pointer files containing path references to launch the program from its installed location."
      },
      {
        difficulty: "hard",
        question: "Why is it dangerous to change a file's extension manually (for example, renaming a file from notes.docx to notes.jpg) just by typing it?",
        options: [
          "It will permanently burn out the monitor pixels when you try to open it",
          "The file contents do not actually transform into an image; the operating system will get confused and fail to open the file because it tries to use the wrong software application",
          "It automatically flags the file as an illegal download and locks the system",
          "It completely deletes the text inside the document permanently"
        ],
        correct: 1,
        rationale: "Renaming the file extension only changes the pointer classification, not the raw binary data inside, causing the OS to fail to open the file."
      }
    ]
  }
];
