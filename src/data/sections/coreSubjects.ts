import { Section } from '../../types/study';

export const coreSubjectsSection: Section = {
  id: 'core-subjects',
  order: 2,
  title: 'Core Subjects',
  shortTitle: 'Core CS',
  tagline: 'Computer Fundamentals, OS, DBMS, Networks, Cloud, System Design & SE',
  description:
    'Foundational computer science theory, operating systems, databases, networking, cloud computing, system design, and software engineering.',
  accentColor: '#0ea5e9',
  accentSoft: 'rgba(14, 165, 233, 0.14)',
  iconName: 'Cpu',
  suggestedTopics: [
    'Computer Fundamentals',
    'Operating Systems',
    'DBMS',
    'Computer Networks',
    'System Design',
  ],
  topics: [
    {
      id: 'computer-fundamentals',
      title: '1. Computer Fundamentals',
      description:
        'Hardware & software, CPU architecture & cores, memory hierarchy (RAM, ROM, Cache, SSD/HDD), programming language levels, compilation/execution flow, and the OS boot process.',
      tags: ['CPU', 'Memory Hierarchy', 'Boot Process', 'Software'],
      concepts: [],
      subTopics: [
        {
          id: 'cf-hardware-cpu',
          title: '1. Hardware, CPU & Architecture',
          description:
            'Core definition of a computer, hardware vs software, input/output devices, motherboard, and CPU internals (ALU, Control Unit, Registers, Cores).',
          tags: ['CPU', 'ALU', 'CU', 'Registers', 'Motherboard'],
          concepts: [
            {
              id: 'cf-computer-hw-sw-io',
              title: 'Computer Overview, Hardware, Software & I/O Devices',
              summary:
                'How a computer converts input into output using physical hardware components, software programs, and the motherboard.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Computer', 'Hardware', 'Software', 'Motherboard', 'I/O'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is a Computer?',
                },
                {
                  type: 'paragraph',
                  text: 'A **computer** is an electronic device that takes **input**, processes data, and produces **output**.',
                },
                {
                  type: 'table',
                  title: 'Hardware vs Software',
                  headers: ['Category', 'Definition', 'Examples'],
                  rows: [
                    [
                      '**Hardware**',
                      'Physical parts of a computer that we can touch',
                      'CPU, RAM, keyboard, mouse, monitor, hard disk',
                    ],
                    [
                      '**Software**',
                      'A set of programs that tells the computer what to do',
                      'Windows, Linux, Chrome, MS Word, Android, iOS',
                    ],
                  ],
                },
                {
                  type: 'list',
                  title: 'Input, Output & Motherboard',
                  items: [
                    '**Input Devices**: Provide data or commands to a computer (Keyboard, mouse, microphone, scanner, webcam).',
                    '**Output Devices**: Display or produce the computer’s results (Monitor, printer, speaker, projector).',
                    '**Motherboard**: The main circuit board of a computer that connects CPU, RAM, storage, GPU, and I/O devices so components can communicate.',
                  ],
                },
              ],
            },
            {
              id: 'cf-cpu-components-cores',
              title: 'CPU (Central Processing Unit) & Multi-Core Architecture',
              summary:
                'Detailed breakdown of CPU responsibilities, ALU, Control Unit (CU), Registers, and how multiple cores speed up multitasking.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['CPU', 'ALU', 'Control Unit', 'Registers', 'Cores'],
              blocks: [
                {
                  type: 'heading',
                  text: 'CPU Responsibilities',
                },
                {
                  type: 'list',
                  items: [
                    'Main processing unit of a computer.',
                    'Executes instructions and performs calculations.',
                    'Controls overall program execution.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cf/cpu-architecture.svg',
                  alt: 'CPU internal architecture diagram showing Control Unit, ALU, Registers, Input Devices, Memory Unit, and Output Devices',
                  title: 'CPU Internal Architecture & System Data Flow',
                  caption:
                    'Control Unit fetches & decodes instructions, ALU computes operations, and Registers hold active data near RAM.',
                },
                {
                  type: 'table',
                  title: 'Core CPU Components',
                  headers: ['Component', 'Primary Role'],
                  rows: [
                    [
                      '**ALU (Arithmetic Logic Unit)**',
                      'Performs arithmetic (`+`, `-`, `*`, `/`), logical operations (`AND`, `OR`, `NOT`), and comparisons',
                    ],
                    [
                      '**Control Unit (CU)**',
                      'Fetches, decodes, and controls instruction execution across CPU & memory',
                    ],
                    [
                      '**Registers**',
                      'Very small, ultra-fast storage inside the CPU that temporarily holds data and instructions',
                    ],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Processor and Core',
                },
                {
                  type: 'list',
                  items: [
                    '**Processor (CPU)**: Hardware chip that executes instructions.',
                    '**Core**: An individual processing unit inside a CPU (each core has its own CU, ALU, and Registers).',
                    '**Multi-Core Advantage**: Multiple cores can handle multiple tasks concurrently and more efficiently.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cf/cpu-hardware-cores.svg',
                  alt: 'Quad-core CPU silicon package showing 4 independent cores, shared L3 cache, and motherboard bus links to RAM, GPU, SSD/HDD, and I/O',
                  title: 'Multi-Core CPU Package & Motherboard Connections',
                  caption:
                    'A physical CPU houses multiple execution cores sharing L3 cache and communicating over motherboard buses.',
                },
              ],
            },
          ],
        },
        {
          id: 'cf-memory-storage',
          title: '2. Memory Hierarchy & Storage',
          description:
            'Primary memory (RAM, ROM, Cache), secondary permanent storage (HDD vs SSD), and the speed-vs-capacity memory hierarchy.',
          tags: ['RAM', 'ROM', 'Cache', 'SSD', 'HDD'],
          concepts: [
            {
              id: 'cf-primary-secondary-memory',
              title: 'Primary Memory (RAM, ROM, Cache) & Secondary Storage (HDD, SSD)',
              summary:
                'Comparison of volatile active memory, non-volatile startup ROM, fast on-chip cache, and permanent magnetic vs flash drives.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Primary Memory', 'Secondary Memory', 'Memory Hierarchy'],
              blocks: [
                {
                  type: 'image',
                  src: '/images/cf/memory-hierarchy.svg',
                  alt: 'Memory hierarchy pyramid showing Registers, Cache, RAM & ROM, and SSD/HDD with speed vs capacity arrows',
                  title: 'Memory Hierarchy: Registers → Cache → RAM → SSD/HDD',
                  caption:
                    'Moving from top to bottom (Registers to SSD/HDD): speed decreases and storage capacity increases.',
                },
                {
                  type: 'heading',
                  text: 'A. Primary Memory',
                },
                {
                  type: 'table',
                  title: 'Primary Memory Types',
                  headers: ['Memory', 'Volatility', 'Key Characteristics'],
                  rows: [
                    [
                      '**RAM (Random Access Memory)**',
                      'Volatile (lost on power off)',
                      'Main temporary memory storing programs and data currently in active use',
                    ],
                    [
                      '**ROM (Read Only Memory)**',
                      'Non-volatile',
                      'Retains data without power; stores firmware and startup instructions',
                    ],
                    [
                      '**Cache Memory**',
                      'Volatile (ultra-fast)',
                      'Small, very fast memory near/inside the CPU storing frequently used data & instructions to cut memory access time',
                    ],
                  ],
                },
                {
                  type: 'heading',
                  text: 'B. Secondary Memory (Permanent Storage)',
                },
                {
                  type: 'table',
                  title: 'HDD vs SSD Comparison',
                  headers: ['Feature', 'HDD (Hard Disk Drive)', 'SSD (Solid State Drive)'],
                  rows: [
                    [
                      'Technology',
                      'Uses spinning magnetic disks and moving parts',
                      'Uses solid-state flash memory with no moving parts',
                    ],
                    [
                      'Speed & Cost',
                      'Generally slower and cheaper per GB',
                      'Much faster and usually more expensive per GB',
                    ],
                    [
                      'Persistence',
                      'Permanent (non-volatile)',
                      'Permanent (non-volatile)',
                    ],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'cf-software-languages',
          title: '3. Software Layers, Languages & Execution Flow',
          description:
            'System, Application, Utility software and Firmware; Machine, Assembly & High-Level languages; Compiler vs Interpreter; and Source-to-CPU execution pipeline.',
          tags: ['Software', 'Compiler', 'Interpreter', 'Linker', 'Loader'],
          concepts: [
            {
              id: 'cf-software-types',
              title: 'Types of Software & Firmware',
              summary:
                'How software is categorized into System Software, Application Software, Utility Software, and low-level Firmware.',
              difficulty: 'Beginner',
              estimatedMinutes: 3,
              tags: ['System Software', 'Application Software', 'Utility', 'Firmware'],
              blocks: [
                {
                  type: 'table',
                  title: 'Four Categories of Software',
                  headers: ['Type', 'Purpose', 'Examples'],
                  rows: [
                    [
                      '**System Software**',
                      'Manages hardware and provides a platform for applications',
                      'Windows, Linux, macOS, Android, iOS',
                    ],
                    [
                      '**Application Software**',
                      'Performs specific end-user tasks',
                      'Chrome (browsing), Word (documents), VLC (media playback)',
                    ],
                    [
                      '**Utility Software**',
                      'Maintains, protects, and manages the computer',
                      'Antivirus, disk cleanup, backup tools, file compression',
                    ],
                    [
                      '**Firmware**',
                      'Low-level software stored in non-volatile memory controlling hardware directly',
                      'BIOS/UEFI, router firmware, printer firmware',
                    ],
                  ],
                },
              ],
            },
            {
              id: 'cf-languages-compiler-execution',
              title: 'Programming Language Levels, Translators & Program Execution',
              summary:
                'From binary machine code and assembly mnemonics to high-level languages, compilers vs interpreters, and the complete Source → CPU execution pipeline.',
              difficulty: 'Beginner',
              estimatedMinutes: 5,
              tags: ['Languages', 'Compiler', 'Interpreter', 'Execution Flow'],
              blocks: [
                {
                  type: 'heading',
                  text: 'Programming Language Levels',
                },
                {
                  type: 'table',
                  title: 'Language Abstraction Levels',
                  headers: ['Level', 'Representation', 'Key Notes'],
                  rows: [
                    [
                      '**Machine Language**',
                      'Binary digits (`0`s and `1`s)',
                      'Directly understood by the CPU; fast but difficult for humans',
                    ],
                    [
                      '**Assembly Language**',
                      'Mnemonics (`MOV`, `ADD`, etc.)',
                      'Easier than binary; an **assembler** converts it into machine code',
                    ],
                    [
                      '**High-Level Language**',
                      'Human-readable syntax (`C`, `C++`, `Java`, `Python`)',
                      'Easy to read and write; requires translation (compiler/interpreter) into machine instructions',
                    ],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Compiler vs Interpreter',
                },
                {
                  type: 'table',
                  title: 'Compiler vs Interpreter',
                  headers: ['Aspect', 'Compiler', 'Interpreter'],
                  rows: [
                    [
                      'Translation Timing',
                      'Translates the entire program before execution',
                      'Translates and executes instructions progressively at runtime',
                    ],
                    [
                      'Error Reporting',
                      'Reports compilation errors together prior to run',
                      'Stops at runtime when encountering an error',
                    ],
                    [
                      'Common Examples',
                      'C, C++',
                      'Python',
                    ],
                  ],
                },
                {
                  type: 'heading',
                  text: 'Program Execution Flow',
                },
                {
                  type: 'list',
                  items: [
                    '**Source Code**: Code written by the programmer.',
                    '**Compiler**: Converts source code into object code.',
                    '**Object Code**: Machine-level code produced by compilation.',
                    '**Linker**: Combines object files and required libraries.',
                    '**Executable File**: Complete program ready for the OS to load and run.',
                    '**Loader**: Loads the executable into memory.',
                    '**RAM**: Holds the loaded program ready for **CPU Execution**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cf/execution-boot-flow.svg',
                  alt: 'Flowcharts showing Program Execution Flow from Source Code to CPU Execution and Boot Sequence from Power ON to Desktop',
                  title: 'Program Execution Pipeline & Boot Sequence',
                  caption:
                    'Top: Source Code → Compiler → Object Code → Linker → Executable → Loader → RAM → CPU. Bottom: Power ON → BIOS/UEFI → Bootloader → Kernel → Desktop.',
                },
              ],
            },
          ],
        },
        {
          id: 'cf-boot-process',
          title: '4. Computer Boot Process & OS Startup',
          description:
            'Step-by-step startup sequence from pressing Power ON through BIOS/UEFI firmware, Bootloader, OS Kernel loading into RAM, and Desktop readiness.',
          tags: ['Boot Process', 'BIOS', 'UEFI', 'Bootloader', 'Kernel'],
          concepts: [
            {
              id: 'cf-boot-sequence',
              title: 'Boot Sequence: Power ON → BIOS/UEFI → Bootloader → Kernel',
              summary:
                'How hardware firmware verifies devices, launches the bootloader, loads the OS kernel into RAM, and starts user services.',
              difficulty: 'Beginner',
              estimatedMinutes: 4,
              tags: ['Boot', 'BIOS/UEFI', 'Kernel', 'OS Startup'],
              blocks: [
                {
                  type: 'heading',
                  text: 'What is the Boot Process?',
                },
                {
                  type: 'paragraph',
                  text: 'The **boot process** is the startup sequence through which a computer initializes hardware and loads the operating system into memory: **Power ON → BIOS/UEFI → Bootloader → OS Kernel → OS Startup → Login/Desktop**.',
                },
                {
                  type: 'image',
                  src: '/images/cf/execution-boot-flow.svg',
                  alt: 'Computer Boot Sequence flowchart: Power ON -> BIOS/UEFI -> Bootloader -> OS Kernel -> OS Startup -> Login/Desktop',
                  title: 'Boot Sequence Overview',
                  caption:
                    'Step-by-step hardware initialization from pressing Power ON through UEFI/Bootloader to Kernel loading in RAM.',
                },
                {
                  type: 'list',
                  title: 'Stages of Booting',
                  items: [
                    '**BIOS / UEFI**: Non-volatile firmware that runs when powered on, initializes hardware, performs basic checks (POST), finds a bootable device, and starts the bootloader. (**UEFI** is the modern replacement for traditional BIOS).',
                    '**Bootloader**: Locates and starts loading the OS kernel.',
                    '**Kernel Loading**: The bootloader loads the OS kernel into **RAM**, and the kernel initializes hardware drivers and essential OS components.',
                    '**OS Startup**: Starts background system services, prepares the **login screen or desktop**, and makes the computer ready for user interaction.',
                  ],
                },
                {
                  type: 'keyTakeaways',
                  points: [
                    'Firmware (**BIOS/UEFI**) bridges raw hardware power-on with the **Bootloader**.',
                    'The **OS Kernel** must be loaded into fast **RAM** before user applications can run.',
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'operating-systems',
      title: '2. Operating System',
      description:
        'OS Fundamentals, Types & Components, Kernels, System Calls, Process Management, CPU Scheduling, Threads, Synchronization, Deadlocks, Banker\'s Algorithm, Memory Management, Swapping & FIFO.',
      tags: ['OS', 'Scheduling', 'Deadlocks', 'Synchronization', 'Memory Management'],
      concepts: [],
      subTopics: [
        {
          id: 'os-fundamentals-types-components',
          title: '1. OS Fundamentals, Types, Kernels & System Calls',
          description:
            'What is an OS, need, 7 functions, goals, resource & control roles, 8 OS types, 5 components, kernel architectures, user vs kernel mode, and system calls.',
          concepts: [
            {
              id: 'os-what-need-functions-goals',
              title: 'What is an OS, Need, 7 Functions, Goals & Roles',
              summary:
                'What is an OS, Why We Need an OS, Functions (1 to 7), Goals (1 to 4), Resource Manager, and Control Program.',
              blocks: [
                { type: 'heading', text: 'OPERATING SYSTEM FUNDAMENTALS' },
                { type: 'heading', text: 'What is an Operating System?' },
                {
                  type: 'paragraph',
                  text: 'An **Operating System (OS)** is system software that acts as an interface between the user/application programs and computer hardware.',
                },
                {
                  type: 'list',
                  items: [
                    'Manages hardware resources.',
                    'Provides services required to run programs.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Basic Flow:
User
↓
Application
↓
Operating System
↓
Hardware

Examples: Windows, Linux, macOS, Android.`,
                },
                { type: 'heading', text: 'Why Do We Need an OS?' },
                {
                  type: 'paragraph',
                  text: 'Without an OS, every application would have to directly manage hardware such as CPU, memory, storage, and I/O devices. The OS simplifies this by providing common services.',
                },
                {
                  type: 'table',
                  title: 'Main Reasons',
                  headers: ['Reason', 'Purpose'],
                  rows: [
                    ['Hardware Management', 'Manages CPU, RAM, disk and I/O devices.'],
                    ['Program Execution', 'Loads and executes applications.'],
                    ['Memory Management', 'Allocates and frees RAM.'],
                    ['Process Management', 'Creates, schedules and terminates processes.'],
                    ['File Management', 'Creates, reads, writes and organizes files.'],
                    ['Security', 'Controls access to system resources.'],
                    ['User Interface', 'Provides CLI or GUI.'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Example: When You Open Chrome',
                  items: [
                    'User clicks Chrome.',
                    'OS loads Chrome into memory.',
                    'OS allocates RAM.',
                    'OS schedules CPU time.',
                    'Chrome starts running.',
                  ],
                },
                { type: 'heading', text: 'Functions of an Operating System' },
                {
                  type: 'list',
                  title: 'The major functions are:',
                  items: [
                    'Process Management',
                    'Memory Management',
                    'File Management',
                    'I/O Management',
                    'Storage Management',
                    'Security and Protection',
                    'User Interface',
                  ],
                },
                { type: 'heading', text: 'Process Management' },
                {
                  type: 'list',
                  items: [
                    'Creates and terminates processes.',
                    'Schedules processes on the CPU.',
                    'Handles process synchronization and communication.',
                  ],
                },
                { type: 'heading', text: 'Memory Management' },
                {
                  type: 'list',
                  items: [
                    'Allocates memory to processes.',
                    'Keeps track of memory usage.',
                    'Frees memory when it is no longer needed.',
                  ],
                },
                { type: 'heading', text: 'b. File Management' },
                {
                  type: 'list',
                  items: [
                    'Creates and deletes files.',
                    'Organizes files into directories.',
                    'Controls file access.',
                  ],
                },
                { type: 'heading', text: 'I/O Management' },
                {
                  type: 'list',
                  items: [
                    'Manages devices such as keyboard, mouse, printer and disk.',
                    'Uses device drivers and other I/O mechanisms.',
                  ],
                },
                { type: 'heading', text: 'Storage Management' },
                {
                  type: 'list',
                  items: [
                    'Manages secondary storage devices.',
                    'Handles disk space allocation and storage organization.',
                  ],
                },
                { type: 'heading', text: 'Security and Protection' },
                {
                  type: 'list',
                  items: [
                    'Controls who can access system resources.',
                    'Provides authentication and permissions.',
                  ],
                },
                { type: 'heading', text: 'User Interface' },
                {
                  type: 'list',
                  items: [
                    'Provides ways for users to interact with the system.',
                    'GUI → Windows desktop.',
                    'CLI → Linux terminal.',
                  ],
                },
                { type: 'heading', text: 'Goals of an Operating System' },
                { type: 'heading', text: 'Convenience' },
                {
                  type: 'list',
                  items: [
                    'Makes the computer easy to use.',
                    'Example: Users don\'t need to manually control the CPU to run a program.',
                  ],
                },
                { type: 'heading', text: 'Efficient Resource Utilization' },
                {
                  type: 'list',
                  items: [
                    'Uses CPU, memory, storage and I/O devices efficiently.',
                    'Example: CPU scheduling allows multiple processes to share the CPU.',
                  ],
                },
                { type: 'heading', text: 'Resource Management' },
                {
                  type: 'list',
                  items: [
                    'Allocates resources to different programs fairly and safely.',
                    'Example: OS decides how much memory a process can use.',
                  ],
                },
                { type: 'heading', text: 'Security and Protection' },
                {
                  type: 'list',
                  items: [
                    'Prevents unauthorized access to resources.',
                    'Example: One process should not normally access another process\'s private memory.',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Interview Answer',
                  text: 'The main goals of an OS are convenience, efficient resource utilization, resource management, and security.',
                },
                { type: 'heading', text: 'OS as a Resource Manager' },
                {
                  type: 'paragraph',
                  text: 'The OS acts as a **resource manager** because it manages and allocates computer resources among different programs.',
                },
                {
                  type: 'list',
                  title: 'Main Resources',
                  items: ['CPU', 'RAM', 'Storage', 'I/O Devices', 'Network'],
                },
                {
                  type: 'paragraph',
                  text: '**Example**: Suppose you are running Chrome, VS Code and a Music Player simultaneously. The OS decides:',
                },
                {
                  type: 'table',
                  headers: ['Resource', 'OS Responsibility'],
                  rows: [
                    ['CPU', 'Which process gets CPU time?'],
                    ['RAM', 'How much memory does each process get?'],
                    ['Disk', 'Where should files be stored?'],
                    ['I/O', 'Which application can use a device?'],
                  ],
                },
                { type: 'heading', text: 'OS as a Control Program' },
                {
                  type: 'paragraph',
                  text: 'The OS also acts as a **control program**. It controls the execution of programs and prevents programs from incorrectly or illegally using system resources.',
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example: Accessing a Protected Resource
Application
↓
Requests protected resource
↓
OS checks permission
↓
Allowed / Denied`,
                },
                {
                  type: 'list',
                  title: 'The OS Controls',
                  items: [
                    'Program execution.',
                    'Access to hardware.',
                    'Access to memory.',
                    'Access to files.',
                    'Privileges and permissions.',
                  ],
                },
              ],
            },
            {
              id: 'os-types-of-os',
              title: 'Types of Operating Systems (1 to 8 & Comparisons)',
              summary:
                'Batch, Multiprogramming, Multitasking, Multiprocessing, Multithreading, Distributed, Network, RTOS, and Comparison Tables.',
              blocks: [
                { type: 'heading', text: 'TYPES OF OPERATING SYSTEMS' },
                {
                  type: 'paragraph',
                  text: 'Different computer systems have different requirements, so operating systems are designed differently to handle those requirements.',
                },
                { type: 'heading', text: 'a. Batch Operating System' },
                {
                  type: 'paragraph',
                  text: 'A **Batch OS** collects similar jobs and executes them in batches without direct user interaction during execution.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p02_1.svg',
                  alt: 'Batch Operating System working diagram: Jobs -> Batch -> OS -> Execute',
                  title: 'Batch OS Working',
                },
                {
                  type: 'list',
                  items: [
                    '**Process Flow**: `Process A → Process B → Process C`',
                    '**Example**: Payroll processing and bank statement generation.',
                  ],
                },
                { type: 'heading', text: 'b. Multiprogramming Operating System' },
                {
                  type: 'paragraph',
                  text: 'A **Multiprogramming OS** keeps multiple programs in memory at the same time. When one program is waiting for I/O, the CPU can execute another program.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p02_2.svg',
                  alt: 'Multiprogramming RAM layout with Program A waiting for I/O and Program B running',
                  title: 'Multiprogramming Example',
                },
                {
                  type: 'list',
                  items: [
                    '**Main Goal**: Increase CPU utilization.',
                    '**Focus**: Keeping the CPU busy by switching to another program when one is waiting.',
                  ],
                },
                { type: 'heading', text: 'c. Multitasking Operating System' },
                {
                  type: 'paragraph',
                  text: 'A **Multitasking OS** allows multiple tasks to make progress apparently at the same time by rapidly switching CPU time between them.',
                },
                {
                  type: 'list',
                  title: 'Example',
                  items: ['Chrome', 'VS Code', 'Music Player'],
                },
                {
                  type: 'list',
                  items: [
                    'You can use all of them seemingly simultaneously.',
                    '**Main Goal**: Improve responsiveness and allow multiple tasks to progress.',
                  ],
                },
                { type: 'heading', text: 'd. Multiprocessing Operating System' },
                {
                  type: 'paragraph',
                  text: 'A **Multiprocessing OS** supports two or more CPUs or processor cores working simultaneously.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p03_1.svg',
                  alt: 'Multiprocessing example: CPU/Core 1, 2, 3 running Process A, B, C',
                  title: 'Multiprocessing Example',
                },
                {
                  type: 'list',
                  items: [
                    'This provides true parallel execution when multiple processing units are available.',
                    '**Main Goal**: Improve processing speed and performance through parallel execution.',
                  ],
                },
                { type: 'heading', text: 'e. Multithreading Operating System' },
                {
                  type: 'paragraph',
                  text: 'A **Multithreading OS** supports multiple threads within a process. A **Thread** is the smallest unit of CPU execution within a process. Multiple threads can share the same process resources.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p03_2.svg',
                  alt: 'Browser Process divided into UI Thread, Network Thread, and Rendering Thread',
                  title: 'Example: Web Browser Process Threads',
                },
                {
                  type: 'paragraph',
                  text: '**Main Goal**: Improve application responsiveness and allow multiple activities within a process.',
                },
                { type: 'heading', text: 'f. Distributed Operating System' },
                {
                  type: 'paragraph',
                  text: 'A **Distributed OS** manages multiple connected computers and makes them appear more like a single system to users/applications.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p03_3.svg',
                  alt: 'Distributed Operating System connecting Computer A, Computer B, Computer C into Distributed System',
                  title: 'Distributed Operating System',
                },
                {
                  type: 'list',
                  items: [
                    'The computers communicate through a network and share resources or workload.',
                    '**Main Goal**: Resource sharing and workload distribution across multiple computers.',
                  ],
                },
                { type: 'heading', text: 'g. Network Operating System' },
                {
                  type: 'paragraph',
                  text: 'A **Network OS** provides services for computers connected through a network. It focuses on managing network resources and allowing systems to communicate and share resources.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    'File sharing.',
                    'Printer sharing.',
                    'User/account management.',
                    'Network security.',
                  ],
                },
                {
                  type: 'list',
                  items: [
                    '**Main Goal**: Provide network services and manage shared resources.',
                    '**Important**: Multiple computers remain clearly separate systems and provide network services to each other.',
                  ],
                },
                { type: 'heading', text: 'h. Real-Time Operating System (RTOS)' },
                {
                  type: 'paragraph',
                  text: 'A **Real-Time OS** is designed to respond to events within predictable timing constraints. The important point is timing, not simply speed.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    'Airbag control systems.',
                    'Medical monitoring systems.',
                    'Industrial control systems.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Main Goal**: Provide responses within specified time limits.',
                },
                { type: 'heading', text: 'Important Differences' },
                {
                  type: 'table',
                  title: 'Multiprogramming vs Multitasking',
                  headers: ['Multiprogramming', 'Multitasking'],
                  rows: [
                    ['Multiple programs are kept in memory.', 'Multiple tasks are given CPU time.'],
                    ['Main goal → CPU utilization.', 'Main goal → Responsiveness.'],
                    ['Focuses on keeping the CPU busy.', 'Focuses on allowing multiple tasks to progress.'],
                    ['CPU switches when a program waits for I/O.', 'CPU rapidly switches between tasks using time-sharing.'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Distributed OS vs Network OS',
                  headers: ['Distributed OS', 'Network OS'],
                  rows: [
                    ['Manages multiple computers as a more unified system.', 'Provides network services to separate computers.'],
                    ['Provides a more unified system view.', 'Computers remain clearly separate systems.'],
                    ['Focuses on resource sharing and coordination.', 'Focuses on communication and network resource sharing.'],
                  ],
                },
              ],
            },
            {
              id: 'os-components-kernels-modes',
              title: 'OS Components, Kernel Architectures & User/Kernel Mode',
              summary:
                'Kernel, Shell, File System, Device Drivers, System Utilities, Monolithic/Micro/Hybrid Kernels, and User vs Kernel Mode.',
              blocks: [
                { type: 'heading', text: 'COMPONENTS OF AN OPERATING SYSTEM' },
                {
                  type: 'paragraph',
                  text: 'The Operating System is made up of several components, and each component has a specific responsibility.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p04_1.svg',
                  alt: 'Operating System components: Kernel, Shell, File System, Device Drivers, System Utilities',
                  title: 'Components of an Operating System',
                },
                { type: 'heading', text: 'Kernel' },
                {
                  type: 'paragraph',
                  text: 'The **Kernel** is the core part of the Operating System. It directly manages hardware and provides essential services to programs.',
                },
                {
                  type: 'list',
                  title: 'Main Responsibilities',
                  items: [
                    'CPU management.',
                    'Memory management.',
                    'Process management.',
                    'I/O management.',
                    'Device management.',
                    'Security and protection.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example: If a program needs to read a file:
Program
↓
Kernel
↓
Storage Device
↓
Data returned to Program`,
                },
                { type: 'heading', text: 'Shell' },
                {
                  type: 'paragraph',
                  text: 'The **Shell** is an interface through which the user interacts with the Operating System. It accepts commands from the user and asks the OS to perform them.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    'Linux Terminal (Bash).',
                    'Windows Command Prompt (CMD).',
                    'PowerShell.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Working:
User Command
↓
Shell
↓
Kernel
↓
Hardware`,
                },
                { type: 'heading', text: 'File System' },
                {
                  type: 'paragraph',
                  text: 'The **File System** manages how files and directories are stored, organized, and accessed on storage devices.',
                },
                {
                  type: 'list',
                  title: 'Main Responsibilities',
                  items: [
                    'Creating files.',
                    'Deleting files.',
                    'Reading and writing files.',
                    'Managing directories.',
                    'Managing file names and metadata.',
                    'Managing file permissions.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: 'The file system organizes data on storage devices. **Examples**: NTFS, FAT32, ext4.',
                },
                { type: 'heading', text: 'Device Drivers' },
                {
                  type: 'paragraph',
                  text: 'A **Device Driver** is software that allows the Operating System to communicate with a specific hardware device. Different hardware devices require appropriate drivers.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    'OS → Printer Driver → Printer.',
                    'OS → Graphics Driver → GPU.',
                    'OS → Network Driver → Network Adapter.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Basic Flow (The driver acts as a translator/interface between the OS and hardware):
Operating System
↓
Device Driver
↓
Hardware Device`,
                },
                { type: 'heading', text: 'System Utilities' },
                {
                  type: 'paragraph',
                  text: '**System Utilities** are programs that help users maintain, configure, monitor, and manage the computer system.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    'Disk cleanup.',
                    'Backup tools.',
                    'Antivirus.',
                    'System monitoring tools.',
                    'File compression tools.',
                    'Disk management tools.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example: If you want to check running processes:
System Utility (Task Manager)
↓
Shows running processes
↓
Displays CPU and Memory Usage`,
                },
                { type: 'heading', text: 'TYPES OF KERNEL ARCHITECTURE' },
                { type: 'heading', text: 'a. Monolithic Kernel' },
                {
                  type: 'paragraph',
                  text: 'In a **Monolithic Kernel**, most major OS services run inside the kernel space.',
                },
                {
                  type: 'list',
                  title: 'Main Characteristics',
                  items: [
                    'Most OS services execute in kernel space.',
                    'Components communicate directly within the kernel.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Advantages',
                  items: [
                    'Fast communication between OS components.',
                    'Good performance.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Disadvantage',
                  items: [
                    'A serious bug in one kernel component can potentially affect the entire kernel.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p05_1.svg',
                  alt: 'Monolithic Kernel architecture diagram',
                  title: 'Monolithic Kernel Architecture',
                },
                {
                  type: 'list',
                  title: 'Kernel Space',
                  items: [
                    'Process Management',
                    'Memory Management',
                    'File System',
                    'Device Drivers',
                    'I/O Management',
                  ],
                },
                { type: 'paragraph', text: '**Examples**: Linux, traditional UNIX.' },
                { type: 'heading', text: 'b. Microkernel' },
                {
                  type: 'paragraph',
                  text: 'A **Microkernel** keeps only the most essential functions inside the kernel. Other OS services run outside the kernel, usually as user-space processes.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p05_2.svg',
                  alt: 'Microkernel architecture diagram',
                  title: 'Microkernel Architecture',
                },
                {
                  type: 'list',
                  title: 'Advantages',
                  items: [
                    'Better isolation.',
                    'More modular.',
                    'Failure of one user-space service is less likely to crash the entire OS.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Disadvantage',
                  items: ['Communication between components can add overhead.'],
                },
                { type: 'paragraph', text: '**Examples**: MINIX 3, QNX, seL4.' },
                { type: 'heading', text: 'c. Hybrid Kernel' },
                {
                  type: 'paragraph',
                  text: 'A **Hybrid Kernel** combines ideas from monolithic and microkernel designs. It keeps many services in kernel space for performance while using a more modular architecture.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p06_1.svg',
                  alt: 'Hybrid Kernel architecture diagram',
                  title: 'Hybrid Kernel Architecture',
                },
                {
                  type: 'list',
                  title: 'Advantages',
                  items: [
                    'Combines performance with modular design.',
                    'Supports multiple OS services efficiently.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Disadvantage',
                  items: [
                    'More complex architecture.',
                    'Large kernel space can increase the impact of kernel-level failures.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Examples**: Windows NT family and Apple\'s XNU are commonly described as hybrid kernels.',
                },
                { type: 'heading', text: 'KERNEL MODE VS USER MODE' },
                {
                  type: 'paragraph',
                  text: 'Modern operating systems use different privilege levels to protect the system.',
                },
                { type: 'heading', text: 'a. User Mode' },
                {
                  type: 'paragraph',
                  text: 'Applications normally run in **User Mode**.',
                },
                {
                  type: 'list',
                  title: 'Characteristics',
                  items: [
                    'Has limited privileges.',
                    'Cannot directly perform sensitive operations such as unrestricted hardware access.',
                    'Must request protected OS services through system calls.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Example**: A normal application cannot simply access another process\'s protected memory.',
                },
                { type: 'heading', text: 'b. Kernel Mode' },
                {
                  type: 'paragraph',
                  text: 'The kernel runs in **Kernel Mode**.',
                },
                {
                  type: 'list',
                  title: 'Characteristics',
                  items: [
                    'Has high privileges.',
                    'Can access protected system resources and hardware through the mechanisms provided by the CPU and OS.',
                    'Performs important OS operations.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p06_2.svg',
                  alt: 'Example Reading a File flow between User Mode, System Call, Kernel Mode, Storage, and return',
                  title: 'Example: Reading a File (User Mode vs Kernel Mode)',
                },
                {
                  type: 'table',
                  title: 'User Mode vs Kernel Mode',                  headers: ['User Mode', 'Kernel Mode'],
                  rows: [
                    ['Applications normally run here.', 'Kernel runs here.'],
                    ['Limited privileges.', 'High privileges.'],
                    ['Cannot directly access protected hardware resources.', 'Can access protected resources.'],
                    ['Uses system calls to request OS services.', 'Executes requested OS operations.'],
                    ['Failure is generally isolated to the application.', 'A serious failure can crash the system.'],
                  ],
                },
              ],
            },
            {
              id: 'os-system-calls',
              title: 'System Calls, 5 Types, Flow & API vs System Call',
              summary:
                'System Call overview, need, Process/File/Device/Information/Communication types, 7-step flow, and API vs System Call.',
              blocks: [
                { type: 'heading', text: 'SYSTEM CALLS' },
                { type: 'heading', text: 'What is a System Call?' },
                {
                  type: 'paragraph',
                  text: 'A **System Call** is the mechanism through which a user-level program requests a service from the OS kernel.',
                },
                {
                  type: 'list',
                  items: [
                    'It is a controlled interface provided by the OS for applications to request services.',
                    'Applications cannot directly perform many privileged operations, so they use system calls.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Basic Flow:
Application (User Mode)
↓
System Call
↓
Kernel (Kernel Mode)
↓
Hardware / OS Resource`,
                },
                {
                  type: 'paragraph',
                  text: 'A system call causes a controlled transition from **User Mode** to **Kernel Mode**.',
                },
                { type: 'heading', text: 'Why Do We Need System Calls?' },
                {
                  type: 'paragraph',
                  text: 'Applications normally run in User Mode, while the kernel runs in Kernel Mode. An application may need to:',
                },
                {
                  type: 'list',
                  items: [
                    'Create a process.',
                    'Read a file.',
                    'Write to a file.',
                    'Allocate system resources.',
                    'Communicate with another process.',
                    'Access a device.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: 'It requests these services through system calls.',
                },
                { type: 'heading', text: 'Types of System Calls' },
                { type: 'heading', text: 'a. Process Control' },
                {
                  type: 'paragraph',
                  text: 'Used to create, execute, manage, and terminate processes.',
                },
                {
                  type: 'list',
                  title: 'Examples (Unix/Linux)',
                  items: [
                    '`fork()` – Creates a new process.',
                    '`exec()` – Executes a new program.',
                    '`wait()` – Waits for a child process to finish.',
                    '`exit()` – Terminates a process.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example:
Parent Process
↓ fork()
Child Process`,
                },
                { type: 'heading', text: 'b. File Management' },
                {
                  type: 'paragraph',
                  text: 'Used to create, open, read, write, and close files.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    '`open()` – Opens a file.',
                    '`read()` – Reads data from a file.',
                    '`write()` – Writes data to a file.',
                    '`close()` – Closes a file.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Example**: `open() → read() → write() → close()`',
                },
                { type: 'heading', text: 'c. Device Management' },
                {
                  type: 'paragraph',
                  text: 'Allows programs to request and control I/O devices through the OS.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    'Reading from a device.',
                    'Writing to a device.',
                    'Requesting device resources.',
                    'Releasing devices.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Basic Flow:
Application
↓
OS
↓
Device Driver
↓
Hardware Device`,
                },
                { type: 'heading', text: 'd. Information Maintenance' },
                {
                  type: 'paragraph',
                  text: 'Used to get or modify system and process information.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    'Get process ID.',
                    'Get system time.',
                    'Get system information.',
                    'Get/set process attributes.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Example**: `getpid() → Returns Process ID.`',
                },
                { type: 'heading', text: 'e. Communication' },
                {
                  type: 'paragraph',
                  text: 'Provides mechanisms for communication between processes.',
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: ['Pipes.', 'Shared Memory.', 'Message Queues.', 'Sockets.'],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Basic Flow:
Process A
↓
Communication Mechanism
↓
Process B`,
                },
                { type: 'heading', text: 'System Call Flow' },
                {
                  type: 'paragraph',
                  text: 'Suppose a program wants to read a file.',
                },
                {
                  type: 'list',
                  title: 'Step-by-Step Process',
                  items: [
                    'Application runs in User Mode.',
                    'Application makes a system call to request file reading.',
                    'CPU switches from User Mode to Kernel Mode.',
                    'Kernel performs the requested operation.',
                    'Result is returned to the application.',
                    'CPU switches from Kernel Mode to User Mode.',
                    'Application continues execution.',
                  ],
                },
                { type: 'heading', text: 'API vs System Call' },
                { type: 'heading', text: 'API (Application Programming Interface)' },
                {
                  type: 'paragraph',
                  text: 'An **API** is a programming interface that applications use to access functionality provided by software libraries or the OS.',
                },
                { type: 'heading', text: 'System Call' },
                {
                  type: 'paragraph',
                  text: 'A **System Call** is the actual OS mechanism used to request a kernel service.',
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Basic Flow:
Application
↓
Library / API
↓
System Call
↓
Kernel`,
                },
                {
                  type: 'table',
                  title: 'Key Differences',
                  headers: ['API', 'System Call'],
                  rows: [
                    ['Interface used by programmers/applications.', 'Interface used to request kernel services.'],
                    ['Can be provided by libraries or the OS.', 'Provided by the OS.'],
                    ['Higher-level programming interface.', 'Lower-level OS interface.'],
                    ['May or may not result in a system call.', 'Specifically requests a kernel service.'],
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Example**: In a typical C program, `printf()` is a library function. It may internally use the `write()` system call to display output.',
                },
              ],
            },
          ],
        },
        {
          id: 'os-process-management',
          title: '2. Process Management, PCB & Process Operations',
          description:
            'Program vs Process, 5 Process States, State Transitions, PCB, Context Switching, Zombie & Orphan Processes, wait(), fork(), and exec().',
          concepts: [
            {
              id: 'os-process-states',
              title: 'Process Management, Program vs Process & 5 Process States',
              summary:
                'Process Management, Program vs Process, 5 Process States (New, Ready, Running, Waiting/Blocked, Terminated), and Transitions.',
              blocks: [
                { type: 'heading', text: 'PROCESS MANAGEMENT' },
                { type: 'heading', text: 'What is Process Management?' },
                {
                  type: 'paragraph',
                  text: '**Process Management** is the OS function responsible for creating, scheduling, managing, and terminating processes. The OS needs process management because many programs may need the CPU at the same time.',
                },
                { type: 'heading', text: 'Program vs Process' },
                { type: 'heading', text: 'Program' },
                {
                  type: 'paragraph',
                  text: 'A **Program** is a passive set of instructions stored on storage.',
                },
                {
                  type: 'list',
                  items: [
                    'Example: `calculator.exe`',
                    'It is just a file until it is executed.',
                  ],
                },
                { type: 'heading', text: 'Process' },
                {
                  type: 'paragraph',
                  text: 'A **Process** is a program that is currently being executed.',
                },
                {
                  type: 'list',
                  items: [
                    'It is an active instance of a program.',
                    'It requires CPU, memory, and other resources during execution.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p08_1.svg',
                  alt: 'Chrome.exe (Stored on SSD) -> Program, Open Chrome -> Chrome -> Process',
                  title: 'Example: Chrome.exe (Stored on SSD)',
                },
                {
                  type: 'table',
                  title: 'Key Differences',
                  headers: ['Program', 'Process'],
                  rows: [
                    ['Passive set of instructions.', 'Active instance of a program.'],
                    ['Stored on storage.', 'Executes in memory.'],
                    ['Does not require CPU execution.', 'Requires CPU time for execution.'],
                    ['Has no execution state.', 'Has different process states.'],
                    ['Example: `calculator.exe`', 'Example: Running Calculator.'],
                  ],
                },
                { type: 'heading', text: 'Process States' },
                {
                  type: 'paragraph',
                  text: 'A process doesn\'t continuously execute on the CPU. It moves through different states during its execution.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p08_2.svg',
                  alt: 'Five Process States diagram: New -> Ready <-> Running -> Terminated and Waiting/Blocked',
                  title: 'Five Important States',
                },
                { type: 'heading', text: 'New' },
                {
                  type: 'list',
                  items: [
                    'The process is being created.',
                    'The OS initializes the process and prepares it for execution.',
                  ],
                },
                { type: 'heading', text: 'Ready' },
                {
                  type: 'list',
                  items: [
                    'The process is ready to execute but is waiting for CPU time.',
                    'The CPU scheduler selects a process from the ready queue.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p08_3.svg',
                  alt: 'Ready Queue P1, P2, P3 Waiting for CPU',
                  title: 'Ready Queue',
                },
                {
                  type: 'paragraph',
                  text: '**Example**: P2 is selected by the CPU scheduler and moves to Running.',
                },
                { type: 'heading', text: 'Running' },
                {
                  type: 'list',
                  items: [
                    'The process is currently executing on the CPU.',
                    'CPU instructions are being executed.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p08_4.svg',
                  alt: 'CPU executing P2 -> Running',
                  title: 'Running State',
                },
                { type: 'heading', text: 'Waiting / Blocked' },
                {
                  type: 'list',
                  items: [
                    'The process is waiting for some event or I/O operation to complete.',
                    'The process doesn\'t need the CPU while waiting for that event.',
                    '**Example**: A process waits for data to be read from a file.',
                  ],
                },
                { type: 'heading', text: 'Terminated' },
                {
                  type: 'list',
                  items: [
                    'The process has finished execution or has been terminated.',
                    'The OS releases the resources allocated to it.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Process State Transitions',
                  headers: ['Transition', 'Reason'],
                  rows: [
                    ['`New → Ready`', 'Process has been created and is ready to run.'],
                    ['`Ready → Running`', 'Scheduler selects the process.'],
                    ['`Running → Ready`', 'Process is preempted, for example, when its time slice expires.'],
                    ['`Running → Waiting`', 'Process requests I/O or waits for an event.'],
                    ['`Waiting → Ready`', 'Required I/O/event is completed.'],
                    ['`Running → Terminated`', 'Process finishes or is terminated.'],
                  ],
                },
              ],
            },
            {
              id: 'os-pcb-context-operations',
              title: 'PCB, Context Switching & Process Operations',
              summary:
                'PCB structure & role in context switching, Process Context, Creation, Termination, Parent/Child, Zombie, Orphan, wait(), fork(), exec().',
              blocks: [
                { type: 'heading', text: 'PROCESS CONTROL BLOCK (PCB)' },
                { type: 'heading', text: 'What is a Process Control Block?' },
                {
                  type: 'paragraph',
                  text: 'A **Process Control Block (PCB)** is a data structure maintained by the OS for each process. It contains important information needed by the OS to manage and track that process.',
                },
                {
                  type: 'table',
                  title: 'Information Stored in PCB',
                  headers: ['PCB Component', 'Description'],
                  rows: [
                    ['Process ID (PID)', 'Unique identifier for the process.'],
                    ['Process State', 'Current state (New, Ready, Running, Waiting, Terminated).'],
                    ['Program Counter', 'Address of the next instruction to execute.'],
                    ['CPU Registers', 'Current values of CPU registers.'],
                    ['Scheduling Information', 'Priority, scheduling queue details, etc.'],
                    ['Memory Management Information', 'Memory addresses, page table and segment information.'],
                    ['I/O / Resource Information', 'Allocated I/O devices, open files, etc.'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Example: PCB for Process P1',
                  headers: ['PCB Field', 'Value'],
                  rows: [
                    ['PID', '101'],
                    ['State', 'Ready'],
                    ['Program Counter', '`0x004000`'],
                    ['Registers', '`R1 = ..., R2 = ...`'],
                    ['Scheduling Info', 'Priority = 2'],
                    ['Memory Info', 'Base = `0x1000`'],
                    ['I/O Info', 'Files = ..., Devices = ...'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Why is PCB Important?',
                  items: [
                    'The OS uses the PCB to track and manage a process.',
                    'Stores the process\'s current execution information.',
                    'Helps the OS resume a process from where it stopped.',
                    'It is important during context switching.',
                  ],
                },
                { type: 'heading', text: 'Role of PCB in Context Switching' },
                {
                  type: 'paragraph',
                  text: '**Context Switching** is the process of saving the state of the currently running process and loading the state of another process.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p09_1.svg',
                  alt: 'Role in Context Switching: Running Process P1 -> Save CPU state in PCB of P1 -> Load CPU state from PCB of P2 -> Next Process P2 runs',
                  title: 'Role of PCB in Context Switching',
                },
                { type: 'heading', text: 'PROCESS CONTEXT AND PROCESS OPERATIONS' },
                { type: 'heading', text: 'Process Context' },
                {
                  type: 'paragraph',
                  text: 'The **Context of a Process** is the information representing its current execution state. It includes important CPU-related information such as: Program Counter, CPU Registers, Process State, Other processor state information.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p10_1.svg',
                  alt: 'Example P1 Instruction 500 and Registers representing current context',
                  title: 'Process Context Example',
                },
                { type: 'heading', text: 'Context Switching' },
                {
                  type: 'paragraph',
                  text: '**Context Switching** is the process of saving the state of one process and loading the state of another process. **Why is it needed?** Because the CPU needs to switch from one process to another to allow multiple processes to make progress.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p10_2.svg',
                  alt: 'Switching from P1 to P2: P1 Running -> Save P1 Context -> Load P2 Context -> P2 Running',
                  title: 'Example: Switching from P1 to P2',
                },
                {
                  type: 'list',
                  title: 'Important Points',
                  items: [
                    'The OS saves the old process\'s context in its PCB and restores the new process\'s saved context.',
                    'Context switching is an overhead because the CPU spends time saving and restoring state instead of executing application instructions.',
                  ],
                },
                { type: 'heading', text: 'Process Creation' },
                {
                  type: 'list',
                  title: 'A new process can be created when:',
                  items: [
                    'A user starts a program.',
                    'An existing process creates another process.',
                    'The OS starts a system service.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: 'In Unix/Linux, `fork()` is commonly used to create a new process.',
                },
                { type: 'heading', text: 'Process Termination' },
                {
                  type: 'list',
                  title: 'A process terminates when:',
                  items: [
                    'It completes its execution.',
                    'It calls `exit()`.',
                    'It is terminated by the OS or another authorized process.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p10_3.svg',
                  alt: 'Running -> exit() -> Terminated',
                  title: 'Process Termination',
                },
                {
                  type: 'paragraph',
                  text: 'The OS then releases the resources associated with the process.',
                },
                { type: 'heading', text: 'Parent and Child Process' },
                {
                  type: 'list',
                  items: [
                    '**Parent Process**: The process that creates another process.',
                    '**Child Process**: The newly created process.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p10_4.svg',
                  alt: 'P1 is parent of P2 and P3',
                  title: 'Parent and Child Process Example',
                },
                { type: 'heading', text: 'Zombie Process' },
                {
                  type: 'paragraph',
                  text: 'A **Zombie Process** is a process that has finished execution but still has an entry in the process table because its parent has not yet collected its termination status.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p10_5.svg',
                  alt: 'Child finishes execution -> Zombie -> Parent calls wait() -> Zombie entry removed',
                  title: 'Zombie Process Example',
                },
                { type: 'heading', text: 'Orphan Process' },
                {
                  type: 'paragraph',
                  text: 'An **Orphan Process** is a child process whose parent process has terminated before the child. In Unix-like systems, an orphan is adopted or re-parented by another system process.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p10_6.svg',
                  alt: 'Parent -> Child -> Parent terminates -> Child still running -> Orphan',
                  title: 'Orphan Process Example',
                },
                { type: 'heading', text: 'wait()' },
                {
                  type: 'paragraph',
                  text: '`wait()` is a Unix/Linux system call used by a parent process to wait for a child process to terminate and collect its termination status.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p11_1.svg',
                  alt: 'Parent wait() -> Child terminates -> Parent continues',
                  title: 'wait() Example',
                },
                {
                  type: 'list',
                  title: 'Importance',
                  items: [
                    'Collects the child\'s termination status.',
                    'Helps remove the child\'s zombie entry from the process table.',
                    'Allows the parent to synchronize with the child.',
                  ],
                },
                { type: 'heading', text: 'fork()' },
                {
                  type: 'paragraph',
                  text: '`fork()` is a Unix/Linux system call used to create a new process. After a successful `fork()`, there are two processes: **Parent Process** and **Child Process**.',
                },
                {
                  type: 'list',
                  title: 'Important Points',
                  items: [
                    'The child gets a new PID.',
                    'Both processes continue execution after the `fork()` call.',
                    'The child initially inherits many attributes of the parent.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p11_2.svg',
                  alt: 'Parent -> fork() -> Parent + Child',
                  title: 'fork() Example',
                },
                { type: 'heading', text: 'exec()' },
                {
                  type: 'paragraph',
                  text: '`exec()` is used to replace the current process\'s program image with another program.',
                },
                {
                  type: 'list',
                  title: 'Important Points',
                  items: [
                    '`exec()` does not normally create a new process.',
                    'It replaces the existing program with a new one.',
                    'The process PID generally remains the same.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p11_3.svg',
                  alt: 'Parent fork() Child -> exec() Runs another program -> wait() Waits for child',
                  title: 'Example Flow: fork(), exec(), wait()',
                },
              ],
            },
          ],
        },
        {
          id: 'os-cpu-scheduling',
          title: '3. CPU Scheduling & Scheduling Algorithms',
          description:
            'CPU Scheduling, Long/Short/Medium-Term Schedulers, 5 Criteria, FCFS, SJF, SRTF, Priority Scheduling, and Round Robin with original example pictures.',
          concepts: [
            {
              id: 'os-schedulers-criteria',
              title: 'CPU Scheduling, Schedulers & 5 Scheduling Criteria',
              summary:
                'Ready Queue flow, Long-Term, Short-Term, and Medium-Term Schedulers, and Formulas + Summary for all 5 Scheduling Criteria.',
              blocks: [
                { type: 'heading', text: 'CPU SCHEDULING' },
                { type: 'heading', text: 'What is CPU Scheduling?' },
                {
                  type: 'paragraph',
                  text: '**CPU Scheduling** is the process of deciding which ready process should get the CPU next.',
                },
                {
                  type: 'list',
                  items: [
                    'Many processes may be ready, but normally a CPU core executes one process/thread at a time.',
                    'The OS uses scheduling algorithms to decide which process gets CPU time.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p11_4.svg',
                  alt: 'Ready Queue P1, P2, P3, P4 -> Scheduler -> CPU',
                  title: 'Basic Flow',
                },
                {
                  type: 'paragraph',
                  text: 'The OS has to decide which process should run first. The scheduling algorithm makes this decision.',
                },
                { type: 'heading', text: 'Scheduler' },
                {
                  type: 'paragraph',
                  text: 'A **Scheduler** is an OS component that selects processes for execution or determines their movement between scheduling queues. Three important types: **1. Long-Term Scheduler**, **2. Short-Term Scheduler**, **3. Medium-Term Scheduler**.',
                },
                { type: 'heading', text: 'a. Long-Term Scheduler (Job Scheduler)' },
                {
                  type: 'paragraph',
                  text: 'Decides which jobs/processes are admitted into main memory and the ready queue.',
                },
                {
                  type: 'list',
                  items: [
                    'Controls the degree of multiprogramming.',
                    'Selects jobs from the job pool on disk.',
                    'Runs less frequently.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p12_1.svg',
                  alt: 'Jobs on Disk -> Long-Term Scheduler -> Ready Queue / Memory',
                  title: 'Long-Term Scheduler Example',
                },
                {
                  type: 'paragraph',
                  text: 'Suppose 100 jobs are waiting on disk. The OS may choose some of them to enter memory and compete for CPU time. **Key Point**: Controls how many processes enter the system for execution.',
                },
                { type: 'heading', text: 'b. Short-Term Scheduler (CPU Scheduler)' },
                {
                  type: 'paragraph',
                  text: 'Selects which ready process gets the CPU next.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p12_2.svg',
                  alt: 'Ready Queue P1, P2, P3 -> Short-Term Scheduler -> CPU',
                  title: 'Short-Term Scheduler Example',
                },
                {
                  type: 'paragraph',
                  text: 'When P1 finishes, the scheduler selects P2 and P2 starts running.',
                },
                {
                  type: 'list',
                  title: 'Key Points',
                  items: [
                    'Selects a process from the ready queue.',
                    'Allocates the CPU to the selected process.',
                    'Runs very frequently, so it must be fast.',
                  ],
                },
                { type: 'heading', text: 'c. Medium-Term Scheduler' },
                {
                  type: 'paragraph',
                  text: 'Temporarily removes processes from main memory and later brings them back. This process is called **Swapping**.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p12_3.svg',
                  alt: 'RAM -> Medium-Term Scheduler -> Disk and Later Disk -> Medium-Term Scheduler -> RAM',
                  title: 'Medium-Term Scheduler Working',
                },
                {
                  type: 'list',
                  title: 'Why is it needed?',
                  items: [
                    'Reduces memory pressure.',
                    'Adjusts the degree of multiprogramming.',
                    'Improves overall system performance.',
                  ],
                },
                { type: 'heading', text: 'Scheduling Criteria' },
                {
                  type: 'list',
                  title: 'The major scheduling criteria are:',
                  items: [
                    'CPU Utilization.',
                    'Throughput.',
                    'Turnaround Time.',
                    'Waiting Time.',
                    'Response Time.',
                  ],
                },
                { type: 'heading', text: 'CPU Utilization' },
                {
                  type: 'paragraph',
                  text: 'CPU Utilization is the percentage of time the CPU is busy executing processes.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'CPU Utilization = (CPU Busy Time / Total Time) × 100',
                  explanation: 'Example: If the CPU is busy for 90 out of 100 seconds: CPU Utilization = (90 / 100) × 100 = 90%',
                },
                { type: 'heading', text: 'Throughput' },
                {
                  type: 'paragraph',
                  text: 'Throughput is the number of processes completed per unit of time.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'Throughput = Number of Completed Processes / Total Time',
                  explanation: 'Example: If 10 processes finish in 5 seconds: Throughput = 10 / 5 = 2 processes/second.',
                },
                { type: 'heading', text: 'Turnaround Time' },
                {
                  type: 'paragraph',
                  text: 'Turnaround Time is the total time taken by a process from submission/arrival until its completion.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'Turnaround Time = Completion Time − Arrival Time',
                  explanation: 'Example: Arrival Time = 2 s, Completion Time = 10 s → Turnaround Time = 10 − 2 = 8 seconds.',
                },
                { type: 'heading', text: 'Waiting Time' },
                {
                  type: 'paragraph',
                  text: 'Waiting Time is the total time a process spends waiting in the ready queue for the CPU.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'Waiting Time = Turnaround Time − CPU Burst Time',
                  explanation: 'Example: Turnaround Time = 10 s, CPU Burst Time = 4 s → Waiting Time = 10 − 4 = 6 seconds. Important: Waiting for I/O is not counted as CPU scheduling waiting time.',
                },
                { type: 'heading', text: 'Response Time' },
                {
                  type: 'paragraph',
                  text: 'Response Time is the time from when a process arrives until it gets the CPU for the first time.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'Response Time = First Start Time − Arrival Time',
                  explanation: 'Example: Arrival Time = 2 s, First Start Time = 5 s → Response Time = 5 − 2 = 3 seconds. Even if the process later waits again, response time only considers the first time it gets the CPU.',
                },
                {
                  type: 'table',
                  title: 'Scheduling Criteria – Summary',
                  headers: ['Criteria', 'Goal'],
                  rows: [
                    ['CPU Utilization', 'Maximize'],
                    ['Throughput', 'Maximize'],
                    ['Turnaround Time', 'Minimize'],
                    ['Waiting Time', 'Minimize'],
                    ['Response Time', 'Minimize'],
                  ],
                },
              ],
            },
            {
              id: 'os-fcfs-scheduling',
              title: 'FCFS (First Come, First Served)',
              summary:
                'FCFS rules, worked example (Gantt chart, CT, TAT, WT, RT, averages), Convoy Effect, and 6 Examples sheet.',
              blocks: [
                { type: 'heading', text: 'FCFS (FIRST COME, FIRST SERVED)' },
                {
                  type: 'paragraph',
                  text: '**FCFS** is the simplest CPU scheduling algorithm in which the process that arrives first gets the CPU first.',
                },
                {
                  type: 'list',
                  title: 'How FCFS Works',
                  items: [
                    'Processes are executed in the order of their arrival time.',
                    'It follows the **FIFO (First In, First Out)** principle.',
                    'FCFS is a **non-preemptive** scheduling algorithm.',
                  ],
                },
                { type: 'heading', text: 'Example' },
                {
                  type: 'table',
                  headers: ['Process', 'Arrival Time', 'Burst Time'],
                  rows: [
                    ['P1', '0', '5'],
                    ['P2', '1', '3'],
                    ['P3', '2', '2'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Execution Order: P1 → P2 → P3

Gantt Chart:
|  P1  |  P2  |  P3  |
0      5      8      10

Completion Time (CT):
• P1 = 5
• P2 = 8
• P3 = 10

Turnaround Time (TAT = Completion Time - Arrival Time):
• P1 = 5 - 0 = 5
• P2 = 8 - 1 = 7
• P3 = 10 - 2 = 8

Waiting Time (WT = Turnaround Time - Burst Time):
• P1 = 5 - 5 = 0
• P2 = 7 - 3 = 4
• P3 = 8 - 2 = 6

Response Time (RT = First Start Time - Arrival Time):
• P1 = 0 - 0 = 0
• P2 = 5 - 1 = 4
• P3 = 8 - 2 = 6

Note: In non-preemptive FCFS, Waiting Time and Response Time are equal.

Average Waiting Time = (0 + 4 + 6) / 3 = 10 / 3 = 3.33 units
Average Turnaround Time = (5 + 7 + 8) / 3 = 20 / 3 = 6.67 units`,
                },
                { type: 'heading', text: 'Preemptive or Non-Preemptive?' },
                {
                  type: 'paragraph',
                  text: 'FCFS is a **non-preemptive** algorithm. Once a process gets the CPU, it continues execution until it completes or blocks for I/O. The CPU is not forcibly taken away just because another process arrives.',
                },
                {
                  type: 'list',
                  title: 'Advantages',
                  items: [
                    'Simple to understand and implement.',
                    'Follows arrival order.',
                    'No starvation due to scheduling order.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Disadvantages',
                  items: [
                    'May cause high waiting and response times.',
                    'Can lead to the **Convoy Effect**.',
                  ],
                },
                { type: 'heading', text: 'Convoy Effect' },
                {
                  type: 'paragraph',
                  text: 'When a long process arrives first, shorter processes must wait until it finishes. Example: `P1 = 20 units`, `P2 = 2 units`, `P3 = 2 units`.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p13_1.svg',
                  alt: 'FCFS Order Gantt chart P1 (0-20), P2 (20-22), P3 (22-24)',
                  title: 'FCFS Convoy Effect',
                  caption: 'Convoy Effect: Short processes get stuck waiting behind a long process, resulting in high waiting time.',
                },
                { type: 'heading', text: 'FCFS – First Come, First Serve (6 Examples)' },
                {
                  type: 'image',
                  src: '/images/os/p14_1.jpg',
                  alt: 'FCFS First Come First Serve 6 solved scheduling examples with Gantt charts and Average WT/TAT',
                  title: 'FCFS – First Come, First Serve (6 Examples)',
                },
              ],
            },
            {
              id: 'os-sjf-scheduling',
              title: 'SJF (Shortest Job First)',
              summary:
                'Non-Preemptive & Preemptive SJF, worked example, Starvation & Aging, and 9 Examples variation sheets.',
              blocks: [
                { type: 'heading', text: 'SJF (SHORTEST JOB FIRST)' },
                {
                  type: 'paragraph',
                  text: '**SJF** is a CPU scheduling algorithm that selects the process with the shortest CPU burst time from the ready queue.',
                },
                {
                  type: 'list',
                  title: 'How SJF Works (Non-Preemptive)',
                  items: [
                    'The process with the smallest burst time is selected first.',
                    'Once selected, it runs until completion or blocks for I/O.',
                    'Then the next shortest available process is selected.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Types of SJF',
                  items: [
                    '**a. Non-Preemptive SJF**: Once a process gets the CPU, it runs until completion or blocks for I/O.',                    '**b. Preemptive SJF (SRTF)**: A newly arrived process with a shorter remaining burst time can preempt the currently running process.',                  ],
                },
                { type: 'heading', text: 'SJF Example (Non-Preemptive)' },
                {
                  type: 'table',
                  headers: ['Process', 'Arrival Time', 'Burst Time'],
                  rows: [
                    ['P1', '0', '7'],
                    ['P2', '1', '4'],
                    ['P3', '2', '2'],
                    ['P4', '3', '1'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Execution Order: P1 → P4 → P3 → P2
(P1 runs first because it is the only process available at time 0.)

Gantt Chart:
|   P1   | P4 | P3 |  P2  |
0        7    8    10     14

Completion Time (CT):
• P1 = 7, P2 = 14, P3 = 10, P4 = 8

Turnaround Time (TAT = Completion Time - Arrival Time):
• P1 = 7 - 0 = 7
• P2 = 14 - 1 = 13
• P3 = 10 - 2 = 8
• P4 = 8 - 3 = 5

Waiting Time (WT = Turnaround Time - Burst Time):
• P1 = 7 - 7 = 0
• P2 = 13 - 4 = 9
• P3 = 8 - 2 = 6
• P4 = 5 - 1 = 4

Response Time (RT = First Start Time - Arrival Time; for non-preemptive SJF, RT = WT):
• P1 = 0, P2 = 9, P3 = 6, P4 = 4

Average Waiting Time = (0 + 9 + 6 + 4) / 4 = 4.75 units
Average Turnaround Time = (7 + 13 + 8 + 5) / 4 = 8.25 units
Average Response Time = (0 + 9 + 6 + 4) / 4 = 4.75 units`,
                },
                { type: 'heading', text: 'Main Problem – Starvation' },
                {
                  type: 'paragraph',
                  text: 'Long processes may wait for a long time if shorter processes keep arriving. This is called **Starvation**. **Solution**: **Aging** gradually increases the priority of waiting processes.',
                },
                {
                  type: 'list',
                  title: 'Advantages',
                  items: [
                    'Reduces average waiting time.',
                    'Efficient for short processes.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Disadvantages',
                  items: [
                    'CPU burst time must be estimated.',
                    'Starvation is possible.',
                  ],
                },
                { type: 'heading', text: 'SJF – Shortest Job First (Non-Preemptive) – 9 Examples' },
                {
                  type: 'image',
                  src: '/images/os/p15_sjf.jpg',
                  alt: 'SJF Non-Preemptive 9 solved examples with Gantt charts and Average WT/TAT',
                  title: 'SJF – Shortest Job First (Non-Preemptive) – 9 Examples',
                },
              ],
            },
            {
              id: 'os-srtf-scheduling',
              title: 'SRTF (Shortest Remaining Time First)',
              summary:
                'Preemptive SJF (SRTF) rules, step-by-step trace, calculation table, and 9 Examples picture.',
              blocks: [
                { type: 'heading', text: 'SRTF (SHORTEST REMAINING TIME FIRST)' },
                {
                  type: 'paragraph',
                  text: '**SRTF** is the preemptive version of SJF. The process with the shortest remaining CPU burst time gets the CPU.',
                },
                {
                  type: 'list',
                  title: 'How SRTF Works',
                  items: [
                    'The CPU selects the process with the minimum remaining burst time.',
                    'If a newly arrived process has a shorter burst time than the currently running process\'s remaining time, the CPU preempts the current process.',
                    'If remaining times are equal, the current process continues.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Key Points',
                  items: [
                    'Preemptive version of SJF.',
                    'Can cause more context switches.',
                    'May cause starvation for long processes.',
                  ],
                },
                { type: 'heading', text: 'SRTF Example' },
                {
                  type: 'table',
                  headers: ['Process', 'Arrival Time', 'Burst Time'],
                  rows: [
                    ['P1', '0', '8'],
                    ['P2', '1', '4'],
                    ['P3', '2', '9'],
                    ['P4', '3', '5'],
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Execution Order**: `P1 → P2 → P4 → P1 → P3`',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p16_1.svg',
                  alt: 'SRTF Gantt chart: P1 (0-1), P2 (1-5), P4 (5-10), P1 (10-17), P3 (17-26)',
                  title: 'Gantt Chart',
                },
                {
                  type: 'list',
                  title: 'Process Execution (Step by Step)',
                  items: [
                    '`t = 0`: P1 starts (remaining = 8).',
                    '`t = 1`: P2 arrives (4 < 7), so P1 is preempted.',
                    '`t = 2`: P3 arrives (9 > 3), so P2 continues.',
                    '`t = 3`: P4 arrives (5 > 2), so P2 continues.',
                    '`t = 5`: P2 completes; P4 is selected.',
                    '`t = 10`: P4 completes; P1 is selected.',
                    '`t = 17`: P1 completes; P3 is selected.',
                    '`t = 26`: P3 completes.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Calculation Table',
                  headers: ['Process', 'CT', 'TAT', 'WT', 'RT'],
                  rows: [
                    ['P1', '17', '17', '9', '0'],
                    ['P2', '5', '4', '0', '0'],
                    ['P3', '26', '24', '15', '15'],
                    ['P4', '10', '7', '2', '2'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Formulas:
• TAT = Completion Time - Arrival Time
• WT = Turnaround Time - Burst Time
• RT = First Start Time - Arrival Time

Average Waiting Time = (9 + 0 + 15 + 2) / 4 = 6.50 units
Average Turnaround Time = (17 + 4 + 24 + 7) / 4 = 13 units
Average Response Time = (0 + 0 + 15 + 2) / 4 = 4.25 units`,
                },
                {
                  type: 'list',
                  title: 'Advantages',
                  items: [
                    'Provides good response time for short processes.',
                    'Can reduce average waiting time.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Disadvantages',
                  items: [
                    'Starvation is possible for long processes.',
                    'More context switches.',
                    'Requires estimating burst times.',
                  ],
                },
                { type: 'heading', text: 'SRTF Examples' },
                {
                  type: 'image',
                  src: '/images/os/p17_1.jpg',
                  alt: 'SRTF 9 solved examples covering preemption, equal arrival, short job arrives later, and idle time',
                  title: 'SRTF – 9 Examples',
                },
              ],
            },
            {
              id: 'os-priority-scheduling',
              title: 'Priority Scheduling',
              summary:
                'Non-Preemptive & Preemptive Priority Scheduling, worked example, Starvation/Aging, and 9 Examples picture.',
              blocks: [
                { type: 'heading', text: 'PRIORITY SCHEDULING' },
                {
                  type: 'paragraph',
                  text: '**Priority Scheduling** is a CPU scheduling algorithm in which the CPU is allocated to the process with the highest priority.',
                },
                {
                  type: 'list',
                  items: [
                    'Lower number = Higher priority (depends on the system).',
                    'If priorities are equal, FCFS is used.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Types',
                  items: [
                    '**a. Non-Preemptive**: Once a process gets the CPU, it runs until completion.',                    '**b. Preemptive**: A newly arrived higher-priority process can preempt the running process.',                  ],
                },
                {
                  type: 'list',
                  title: 'Key Points',
                  items: [
                    'CPU allocation is based on priority.',
                    'Low-priority processes may suffer from **Starvation**.',
                    '**Aging** helps prevent starvation by gradually increasing waiting processes\' priority.',
                  ],
                },
                { type: 'heading', text: 'Example – Non-Preemptive' },
                {
                  type: 'paragraph',
                  text: 'Assume: Lower number = Higher priority.',
                },
                {
                  type: 'table',
                  headers: ['Process', 'AT', 'BT', 'Priority'],
                  rows: [
                    ['P1', '0', '10', '3'],
                    ['P2', '1', '4', '1'],
                    ['P3', '2', '6', '4'],
                    ['P4', '3', '3', '2'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Execution Order: P1 → P2 → P4 → P3

Gantt Chart:
|   P1   |  P2  |  P4  |  P3  |
0        10     14     17     23`,
                },
                {
                  type: 'table',
                  title: 'Calculation Table',
                  headers: ['Process', 'CT', 'TAT', 'WT', 'RT'],
                  rows: [
                    ['P1', '10', '10', '0', '0'],
                    ['P2', '14', '13', '9', '9'],
                    ['P3', '23', '21', '15', '15'],
                    ['P4', '17', '14', '11', '11'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Formulas:
• TAT = CT - AT
• WT = TAT - BT
• RT = First Start Time - AT

Average Waiting Time = (0 + 9 + 15 + 11) / 4 = 8.75
Average Turnaround Time = (10 + 13 + 21 + 14) / 4 = 14.5`,
                },
                {
                  type: 'list',
                  items: [
                    '**Advantages**: High-priority processes get faster execution.',
                    '**Disadvantages**: Starvation of low-priority processes is possible.',
                  ],
                },
                { type: 'heading', text: 'Priority Scheduling Examples' },
                {
                  type: 'image',
                  src: '/images/os/p18_1.jpg',
                  alt: 'Priority Scheduling 9 solved examples covering same priority FCFS, preemptions, idle time, and mixed priorities',
                  title: 'Priority Scheduling – 9 Examples',
                },
              ],
            },
            {
              id: 'os-round-robin-scheduling',
              title: 'Round Robin (RR)',
              summary:
                'Time Quantum (q), FIFO ready queue working, Time Quantum = 4 trace pic, calculation table, and 6 Examples picture.',
              blocks: [
                { type: 'heading', text: 'ROUND ROBIN (RR)' },
                {
                  type: 'paragraph',
                  text: '**Round Robin** is a preemptive CPU scheduling algorithm in which each process gets a fixed time slice called **Time Quantum (q)**.',
                },
                {
                  type: 'list',
                  items: [
                    'If a process finishes within the quantum, it leaves the queue.',
                    'Otherwise, it is preempted and moved to the end of the ready queue.',
                    'Mainly used in time-sharing systems.',
                  ],
                },
                {
                  type: 'list',
                  title: 'How It Works',
                  items: [
                    'Processes are maintained in a FIFO ready queue.',
                    'Each process gets CPU time for one quantum.',
                    'If unfinished, it moves to the end of the queue.',
                    'The process repeats until all processes finish.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Key Points',
                  items: [
                    'Preemptive scheduling algorithm.',
                    'Provides equal CPU time to processes.',
                    'Small quantum → More context switches.',
                    'Large quantum → Behaves like FCFS.',
                  ],
                },
                { type: 'heading', text: 'Example (Time Quantum = 4)' },
                {
                  type: 'table',
                  headers: ['Process', 'AT', 'BT'],
                  rows: [
                    ['P1', '0', '10'],
                    ['P2', '1', '5'],
                    ['P3', '2', '8'],
                    ['P4', '3', '6'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Gantt Chart:
| P1 | P2 | P3 | P4 | P1 | P2 | P3 | P4 | P1 |
0    4    8    12   16   20   21   25   27   29`,
                },
                {
                  type: 'image',
                  src: '/images/os/c_p18_2.svg',
                  alt: 'Process Execution Step by Step table for Round Robin Time Quantum = 4',
                  title: 'Process Execution (Step by Step)',
                },
                {
                  type: 'table',
                  title: 'Calculation Table',
                  headers: ['Process', 'CT', 'TAT', 'WT', 'RT'],
                  rows: [
                    ['P1', '29', '29', '19', '0'],
                    ['P2', '21', '20', '15', '3'],
                    ['P3', '25', '23', '15', '6'],
                    ['P4', '27', '24', '18', '9'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Formulas:
• TAT = CT - AT
• WT = TAT - BT
• RT = First Start Time - AT

Average Waiting Time = (19 + 15 + 15 + 18) / 4 = 16.75 units
Average Turnaround Time = (29 + 20 + 23 + 24) / 4 = 24 units`,
                },
                {
                  type: 'list',
                  title: 'Advantages',
                  items: [
                    'Fair CPU allocation.',
                    'Good for interactive systems.',
                    'Prevents starvation.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Disadvantages',
                  items: [
                    'More context-switching overhead.',
                    'Performance depends on time quantum.',
                  ],
                },
                { type: 'heading', text: 'Round Robin Examples' },
                {
                  type: 'image',
                  src: '/images/os/p19_1.jpg',
                  alt: 'Round Robin 6 solved examples covering q=3, q=10 (FCFS-like), q=1 (max switches), q=4, and preemption effect',
                  title: 'Round Robin – 6 Examples',
                },
              ],
            },
          ],
        },
        {
          id: 'os-threads-synchronization',
          title: '4. Threads & Process Synchronization',
          description:
            'Threads, Process vs Thread, Concurrency vs Parallelism, ULT/KLT, Threading Models, Critical Section, Mutex, Semaphores, and Classical Problems.',
          concepts: [
            {
              id: 'os-threads-concurrency-models',
              title: 'Threads, Concurrency vs Parallelism, ULT/KLT & Threading Models',
              summary:
                'Threads, Process vs Thread, 5 Advantages, Concurrency vs Parallelism, ULT vs KLT, and Many-to-One/One-to-One/Many-to-Many models.',
              blocks: [
                { type: 'heading', text: 'THREADS' },
                {
                  type: 'paragraph',
                  text: 'A **thread** is the smallest unit of CPU execution within a process.',
                },
                {
                  type: 'list',
                  items: [
                    'A process can have one or multiple threads.',
                    'Threads allow concurrent execution within the same process.',
                    'Threads are lightweight compared to processes.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p19_2.svg',
                  alt: 'Process with Thread 1, Thread 2, Thread 3 sharing process resources (address space, open files)',
                  title: 'Process with Multiple Threads',
                },
                {
                  type: 'table',
                  title: 'Process vs Thread',
                  headers: ['Aspect', 'Process vs Thread'],
                  rows: [
                    ['Meaning', 'Process: Independent executing program · Thread: Execution unit within a process'],
                    ['Address Space', 'Process: Has its own address space · Thread: Shares process address space'],
                    ['Creation/Switch Cost', 'Process: Higher · Thread: Lower'],
                    ['Isolation', 'Process: More isolated · Thread: Less isolated'],
                    ['Communication', 'Process: More complex · Thread: Easier through shared memory'],
                  ],
                },
                { type: 'heading', text: 'Why Threads?' },
                {
                  type: 'paragraph',
                  text: 'Threads allow different parts of the same program to execute concurrently while sharing process resources.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p20_1.svg',
                  alt: 'Browser divided into UI, Network, and Rendering threads',
                  title: 'Example – Browser Threads',
                },
                { type: 'heading', text: 'ADVANTAGES OF THREADS' },
                { type: 'heading', text: 'Responsiveness' },
                {
                  type: 'paragraph',
                  text: 'One thread can continue working while another thread waits for data. **Example**: UI remains responsive while the network thread downloads data.',
                },
                { type: 'heading', text: 'Better Concurrency' },
                {
                  type: 'paragraph',
                  text: 'Multiple threads can make progress during overlapping periods.',
                },
                { type: 'heading', text: 'Resource Sharing' },
                {
                  type: 'list',
                  title: 'Threads within the same process share (making communication easier):',
                  items: ['Code', 'Data', 'Heap', 'Open files'],
                },
                { type: 'heading', text: 'Lower Overhead' },
                {
                  type: 'paragraph',
                  text: 'Creating and switching between threads is generally cheaper than processes because threads share resources.',
                },
                { type: 'heading', text: 'Better Resource Utilization' },
                {
                  type: 'list',
                  items: [
                    'CPU can execute another thread while one thread waits for I/O.',
                    'Example: Thread 1 → Waiting for disk; Thread 2 → Running on CPU.',
                  ],
                },
                { type: 'heading', text: 'CONCURRENCY VS PARALLELISM' },
                {
                  type: 'list',
                  items: [
                    '**Concurrency**: Multiple tasks make progress during overlapping periods, but they do not necessarily execute at the same time.',
                    '**Parallelism**: Multiple tasks execute at the same time, typically on different CPU cores.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example:
Concurrency:
CPU → T1 → T2 → T1 → T3

Parallelism:
Core 1 → Thread 1
Core 2 → Thread 2`,
                },
                { type: 'heading', text: 'USER-LEVEL THREADS & KERNEL-LEVEL THREADS' },
                {
                  type: 'paragraph',
                  text: 'These describe who manages the threads: the user-level thread library or the OS kernel.',
                },
                { type: 'heading', text: 'a. User-Level Threads (ULT)' },
                {
                  type: 'list',
                  items: [
                    'Managed by a thread library in user space.',
                    'Kernel may see the process rather than individual threads.',
                    'Generally faster to create and manage.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p20_2.svg',
                  alt: 'Process threads connected through user-space Thread Library to Kernel',
                  title: 'User-Level Threads (ULT)',
                },
                { type: 'heading', text: 'b. Kernel-Level Threads (KLT)' },
                {
                  type: 'paragraph',
                  text: 'Kernel-level threads are managed directly by the operating system kernel.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p21_1.svg',
                  alt: 'Kernel-Level Threads where Kernel manages Thread 1, Thread 2, Thread 3 directly',
                  title: 'Kernel-Level Threads (KLT)',
                },
                {
                  type: 'table',
                  title: 'User-Level vs Kernel-Level Threads',
                  headers: ['User-Level Threads', 'Kernel-Level Threads'],
                  rows: [
                    ['Managed by thread library', 'Managed by OS kernel'],
                    ['Kernel may not know individual threads', 'Kernel knows individual threads'],
                    ['Generally faster management', 'Generally more overhead'],
                    ['Scheduling handled by thread library', 'Scheduling handled by OS'],
                  ],
                },
                { type: 'heading', text: 'THREADING MODELS' },
                {
                  type: 'paragraph',
                  text: 'Threading models define how user threads are mapped to kernel threads.',
                },
                { type: 'heading', text: 'a. Many-to-One' },
                {
                  type: 'list',
                  items: [
                    'Many user threads → One kernel thread.',
                    'If one thread blocks, the entire process may block.',
                    'No parallel execution on multiple CPU cores.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p21_2.svg',
                  alt: 'Many-to-One threading model mapping Thread 1, 2, 3 to one Kernel Thread',
                  title: 'a. Many-to-One Model',                },
                { type: 'heading', text: 'b. One-to-One' },
                {
                  type: 'list',
                  items: [
                    'One user thread → One kernel thread.',
                    'If one thread blocks, others can continue.',
                    'Supports parallel execution.',
                    'More kernel overhead.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p21_3.svg',
                  alt: 'One-to-One threading model mapping each User Thread to its own Kernel Thread',
                  title: 'b. One-to-One Model',                },
                { type: 'heading', text: 'c. Many-to-Many' },
                {
                  type: 'list',
                  items: [
                    'Many user threads → Many kernel threads.',
                    'Multiple user threads share a pool of kernel threads.',
                    'Combines flexibility and parallelism.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p21_4.svg',
                  alt: 'Many-to-Many threading model mapping 4 User Threads to 3 Kernel Threads',
                  title: 'c. Many-to-Many Model',                },
              ],
            },
            {
              id: 'os-critical-section-tools',
              title: 'Process Synchronization, Critical Section, Mutex & Semaphores',
              summary:
                'Race Condition, Critical Section & 4-part Structure, 3 Requirements, Mutex, Binary & Counting Semaphores.',
              blocks: [
                { type: 'heading', text: 'PROCESS SYNCHRONIZATION' },
                {
                  type: 'paragraph',
                  text: '**Process synchronization** controls how multiple processes or threads access shared resources to ensure correct and consistent results.',
                },
                { type: 'heading', text: 'Race Condition' },
                {
                  type: 'paragraph',
                  text: 'A **race condition** occurs when multiple processes or threads access shared data concurrently, and the final result depends on the execution order.',
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example: Suppose count = 5 and two threads execute count++.
• Thread 1 reads 5.
• Thread 2 reads 5.
• Thread 1 writes 6.
• Thread 2 writes 6.

Expected result = 7
Actual result = 6
This is called a Race Condition.`,
                },
                { type: 'heading', text: 'Critical Section' },
                {
                  type: 'paragraph',
                  text: 'A **critical section** is the part of a program where shared data or resources are accessed or modified. Example: `count++`. Multiple threads accessing this operation simultaneously can cause a race condition.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p22_1.svg',
                  alt: 'Thread -> Other Code -> Critical Section -> Access shared data -> Other Code',
                  title: 'Critical Section Flow',
                },
                { type: 'heading', text: 'Critical Section Problem' },
                {
                  type: 'paragraph',
                  text: 'It is the problem of ensuring that multiple processes or threads safely access shared resources without conflicts. **The main goal is**: Only the appropriate process/thread should execute the critical section at a time, while still allowing others to make progress.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p22_2.svg',
                  alt: 'Basic Structure: Entry Section -> Critical Section -> Exit Section -> Remainder Section',
                  title: 'Basic Structure',
                },
                {
                  type: 'list',
                  items: [
                    '**Entry Section**: Requests permission to enter.',
                    '**Critical Section**: Accesses shared resources.',
                    '**Exit Section**: Releases permission.',
                    '**Remainder Section**: Executes other code.',
                  ],
                },
                { type: 'heading', text: 'CRITICAL SECTION REQUIREMENTS' },
                { type: 'heading', text: 'Mutual Exclusion' },
                {
                  type: 'list',
                  items: [
                    'Only one process/thread can execute the critical section at a time.',
                    'Others must wait until it exits.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p22_3.svg',
                  alt: 'Mutual Exclusion: Thread 1 inside Critical Section, Thread 2 must wait',
                  title: 'Mutual Exclusion Example',
                },
                { type: 'heading', text: 'Progress' },
                {
                  type: 'paragraph',
                  text: 'If the critical section is empty and processes are waiting, one of them must be selected without indefinite delay.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p22_4.svg',
                  alt: 'Progress: Critical Section Empty, T1 or T2 waiting -> one selected',
                  title: 'Progress Example',
                },
                { type: 'heading', text: 'Bounded Waiting' },
                {
                  type: 'list',
                  items: [
                    'A process should not wait forever to enter the critical section.',
                    'There must be a limit on how many times others can enter before it gets its turn.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p23_1.svg',
                  alt: 'Bounded Waiting example: T1 keeps waiting if T2 keeps entering repeatedly',
                  title: 'Bounded Waiting Example',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p23_2.svg',
                  alt: 'Bathroom Analogy Shared Resource with One Key',
                  title: 'Simple Example – Bathroom Analogy',
                },
                {
                  type: 'list',
                  items: [
                    '**Mutual Exclusion**: Only one person can use the bathroom at a time.',
                    '**Progress**: If the bathroom is empty, a waiting person should be allowed to enter.',
                    '**Bounded Waiting**: A person waiting should eventually get a turn.',
                  ],
                },
                { type: 'heading', text: 'SYNCHRONIZATION TOOLS' },
                {
                  type: 'paragraph',
                  text: 'Synchronization tools control access to shared resources and prevent race conditions.',
                },
                { type: 'heading', text: 'a. Mutex (Mutual Exclusion)' },
                {
                  type: 'list',
                  items: [
                    'A lock that allows only one thread to access a shared resource at a time.',
                    'The thread that locks the mutex must unlock it.',
                  ],
                },
                {
                  type: 'list',
                  title: 'How It Works',
                  items: [
                    'Thread acquires the mutex.',
                    'If the lock is free, it enters the critical section.',
                    'Other threads wait.',
                    'After execution, the thread releases the lock.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p23_3.svg',
                  alt: 'Mutex example: Shared Resource -> Mutex -> T1 Lock/Access/Unlock, T2 Wait',
                  title: 'Mutex Example',
                },
                { type: 'heading', text: 'b. Semaphore' },
                {
                  type: 'paragraph',
                  text: 'A **semaphore** is a synchronization mechanism that uses a counter to control access to shared resources. Two operations: `wait() / P()` → Decreases the counter; waits if no permit is available. `signal() / V()` → Increases the counter and releases a permit.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p23_4.svg',
                  alt: 'Semaphore = 3 printers: T1, T2, T3 use printers while T4 waits until signal()',
                  title: 'Semaphore Example (3 printers)',
                },
                { type: 'heading', text: 'Types of Semaphore — A. Binary Semaphore' },
                {
                  type: 'list',
                  items: [
                    'Has only two values: `0` and `1`.',
                    'Used to control access to a shared resource.',
                    'Example (`Semaphore = 1`): T1 `wait()` → Enters (`count = 0`) → T2 `wait()` → Waits → T1 `signal()` → Releases (`count = 1`) → T2 Enters.',
                  ],
                },
                { type: 'heading', text: 'Types of Semaphore — B. Counting Semaphore' },
                {
                  type: 'list',
                  items: [
                    'Can have values `0, 1, 2, 3, etc.`',
                    'Used when multiple instances of a resource are available.',
                    'Example (`3 Printers`, `Semaphore = 3`): Three threads can use the printers simultaneously; a fourth thread must wait until a printer becomes free.',
                    'Summary: **Mutex** → One thread at a time · **Binary Semaphore** → 0 or 1 permit · **Counting Semaphore** → Multiple permits.',
                  ],
                },
              ],
            },
            {
              id: 'os-classical-sync-problems',
              title: 'Classical Synchronization Problems (1 to 3)',
              summary:
                'Producer-Consumer (Bounded Buffer), Readers-Writers (3 variants), and Dining Philosophers Problem.',
              blocks: [
                { type: 'heading', text: 'CLASSICAL SYNCHRONIZATION PROBLEMS' },
                {
                  type: 'paragraph',
                  text: 'Classical synchronization problems are standard problems used to understand process/thread synchronization and how mechanisms such as mutexes and semaphores prevent conflicts when accessing shared resources.',
                },
                { type: 'heading', text: 'Producer–Consumer Problem (Bounded Buffer Problem)' },
                {
                  type: 'paragraph',
                  text: 'It is a synchronization problem where producers add data to a shared buffer and consumers remove data from it.',
                },
                {
                  type: 'list',
                  title: 'Processes Involved',
                  items: [
                    '**Producer**: Produces data and adds it to the buffer.',
                    '**Consumer**: Removes data from the buffer and consumes it.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Main Rules',
                  items: [
                    'Buffer has limited capacity.',
                    'Producer must wait if the buffer is full.',
                    'Consumer must wait if the buffer is empty.',
                    'Both must safely access the shared buffer.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Synchronization Tools',
                  headers: ['Tool', 'Purpose'],
                  rows: [
                    ['Mutex', 'Protects the shared buffer (critical section).'],
                    ['Empty', 'Counts empty slots; initially equal to buffer capacity.'],
                    ['Full', 'Counts filled slots; initially 0.'],
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Example**: If buffer capacity is 3, the producer waits when all 3 slots are full, and the consumer waits when the buffer is empty.',
                },
                { type: 'heading', text: 'Readers–Writers Problem' },
                {
                  type: 'paragraph',
                  text: 'It is a synchronization problem where multiple readers can access shared data simultaneously, but a writer requires exclusive access to modify it.',
                },
                {
                  type: 'list',
                  title: 'Processes Involved',
                  items: [
                    '**Reader**: Reads shared data without modifying it.',
                    '**Writer**: Modifies shared data.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Main Rules',
                  items: [
                    'Multiple readers can read simultaneously.',
                    'Only one writer can access the data at a time.',
                    'Readers cannot read while a writer is modifying the data.',
                    'Data must remain consistent.',
                    'Neither readers nor writers should wait indefinitely.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Variants',
                  headers: ['Type', 'Meaning'],
                  rows: [
                    ['Reader Priority', 'Readers get preference over writers.'],
                    ['Writer Priority', 'Writers get preference over readers.'],
                    ['Fair Solution', 'Gives fair access and prevents starvation.'],
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Main Problem**: Readers and writers must be scheduled safely so that data remains consistent and starvation is avoided.',
                },
                { type: 'heading', text: 'Dining Philosophers Problem' },
                {
                  type: 'paragraph',
                  text: 'It is a synchronization problem where philosophers sit around a circular table. Each philosopher needs two forks to eat, one on each side.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p24_1.svg',
                  alt: 'Dining Philosophers circular table with P1-P5 and Forks F1-F5',
                  title: 'Dining Philosophers Table',
                },
                {
                  type: 'table',
                  title: 'Resource Allocation (Five philosophers share five forks)',
                  headers: ['Philosopher', 'Required Forks'],
                  rows: [
                    ['P1', 'F1 and F2'],
                    ['P2', 'F2 and F3'],
                    ['P3', 'F3 and F4'],
                    ['P4', 'F4 and F5'],
                    ['P5', 'F5 and F1'],
                  ],
                },
                {
                  type: 'list',
                  title: 'The Problem',
                  items: [
                    'P1 holds F1 and waits for F2.',
                    'P2 holds F2 and waits for F3.',
                    'P3 holds F3 and waits for F4.',
                    'P4 holds F4 and waits for F5.',
                    'P5 holds F5 and waits for F1.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: 'Now, everyone waits for the second fork. This situation can cause **deadlock**.',
                },
                {
                  type: 'list',
                  title: 'Main Concepts Demonstrated',
                  items: ['Mutual Exclusion', 'Deadlock', 'Starvation', 'Resource Allocation'],
                },
              ],
            },
          ],
        },
        {
          id: 'os-deadlocks-bankers',
          title: '5. Deadlocks, RAG & Banker\'s Algorithm',
          description:
            'Deadlock 4 Necessary Conditions, Resource Allocation Graph (RAG + 6 Examples), Prevention/Avoidance/Detection/Recovery, and Banker\'s Algorithm + 6 Examples.',
          concepts: [
            {
              id: 'os-deadlock-rag',
              title: 'Deadlock, 4 Necessary Conditions & Resource Allocation Graph (RAG)',
              summary:
                'Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait, RAG Nodes/Edges, Detection rules, and 6 RAG Examples.',
              blocks: [
                { type: 'heading', text: 'DEADLOCK' },
                {
                  type: 'paragraph',
                  text: '**Deadlock** is a situation where two or more processes wait indefinitely for resources held by each other, so none of them can continue execution.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p25_1.svg',
                  alt: 'Deadlock Example: P1 holds R1 and waits for R2; P2 holds R2 and waits for R1',
                  title: 'Deadlock Example (Two processes, two resources)',
                  caption: 'Result: Neither process can proceed → Deadlock.',
                },
                { type: 'heading', text: 'Four Necessary Conditions of Deadlock' },
                {
                  type: 'paragraph',
                  text: 'All four conditions must exist simultaneously for a deadlock to occur. If any one condition is prevented, deadlock cannot occur.',
                },
                { type: 'heading', text: 'Mutual Exclusion' },
                {
                  type: 'paragraph',
                  text: 'A resource can be used by only one process at a time. **Example**: Only one process can use a printer at a time.',
                },
                { type: 'heading', text: 'Hold and Wait' },
                {
                  type: 'list',
                  items: [
                    'A process holds one resource while waiting for another resource.',
                    'Example: `P1` holds `R1` and waits for `R2` without releasing `R1`.',
                  ],
                },
                { type: 'heading', text: 'No Preemption' },
                {
                  type: 'list',
                  items: [
                    'A resource cannot be forcibly taken away from a process. The process must release it voluntarily.',
                    'Example: `P1` holds `R1`, `P2` requests `R1`, the OS cannot forcibly take `R1` from `P1`.',
                  ],
                },
                { type: 'heading', text: 'Circular Wait' },
                {
                  type: 'paragraph',
                  text: 'A circular chain of processes exists, where each process waits for a resource held by the next process.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p25_2.svg',
                  alt: 'Circular Wait: P1 waits for R2 -> P2 waits for R3 -> P3 waits for R1',
                  title: 'Circular Wait Example',
                },
                {
                  type: 'list',
                  title: 'Simple Real-Life Example',
                  items: [
                    'Two people share a pen and a book:',
                    'Person A has the pen and needs the book.',
                    'Person B has the book and needs the pen.',
                    'Both keep waiting for each other. **Result**: Deadlock.',
                  ],
                },
                { type: 'heading', text: 'RESOURCE ALLOCATION GRAPH (RAG)' },
                {
                  type: 'paragraph',
                  text: 'A **Resource Allocation Graph (RAG)** is a directed graph used to represent which resources are allocated to processes and which resources are requested by processes. It is mainly used to analyze deadlocks.',
                },
                {
                  type: 'table',
                  title: 'Types of Nodes',                  headers: ['Node', 'Representation'],
                  rows: [
                    ['Process', 'Circle (P1, P2)'],
                    ['Resource', 'Rectangle (R1, R2)'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p25_3.svg',
                  alt: 'RAG Nodes: Process as Circle (P1, P2) and Resource as Rectangle (R1, R2)',
                  title: 'RAG Node Representations',
                },
                { type: 'heading', text: 'Types of Edges' },
                {
                  type: 'list',
                  items: [
                    '**a. Request Edge (Process → Resource)**: Represents a process requesting or waiting for a resource (`P1 → R1`).',                    '**b. Assignment Edge (Resource → Process)**: Represents a resource allocated to a process (`R1 → P1`).',                  ],
                },
                { type: 'heading', text: 'Example' },
                {
                  type: 'list',
                  items: [
                    'Given: `P1` holds `R1` and requests `R2`.',
                    '`P2` holds `R2` and requests `R1`.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p26_1.svg',
                  alt: 'RAG Graph: R1->P1 (holds), P1->R2 (requests), R2->P2 (holds), P2->R1 (requests)',
                  title: 'Graph Representation',
                },
                {
                  type: 'list',
                  title: 'Meaning',
                  items: [
                    '`R1 → P1`: R1 is allocated to P1.',
                    '`P1 → R2`: P1 is waiting for R2.',
                    '`R2 → P2`: R2 is allocated to P2.',
                    '`P2 → R1`: P2 is waiting for R1.',
                  ],
                },
                { type: 'heading', text: 'c. Deadlock Detection' },
                {
                  type: 'list',
                  items: [
                    'If a cycle exists in a RAG with one instance of each resource type, deadlock exists.',
                    'If a cycle exists with multiple instances of a resource type, deadlock may exist, but it is not guaranteed.',
                    'No cycle means no deadlock.',
                  ],
                },
                { type: 'heading', text: 'RAG Solved Examples' },
                {
                  type: 'image',
                  src: '/images/os/p26_2.jpg',
                  alt: 'RAG 6 solved examples showing Resource Allocation Graphs with cycles (deadlock) and cycle-free graphs (no deadlock)',
                  title: 'RAG Solved Examples (1 to 6)',
                },
              ],
            },
            {
              id: 'os-deadlock-handling',
              title: 'Deadlock Handling: Prevention, Avoidance, Detection & Recovery',
              summary:
                '4 Methods: Prevention table, Avoidance safe-state flowchart, Detection RAG/cycle, and Recovery (Termination & Preemption).',
              blocks: [
                { type: 'heading', text: 'DEADLOCK HANDLING' },
                {
                  type: 'paragraph',
                  text: '**Deadlock handling** refers to the methods an operating system uses to prevent, avoid, detect, or recover from deadlocks.',
                },
                { type: 'heading', text: 'a. Deadlock Prevention' },
                {
                  type: 'paragraph',
                  text: 'The OS designs the system so that at least one of the four necessary deadlock conditions never occurs.',
                },
                {
                  type: 'table',
                  title: 'Prevention Methods',
                  headers: ['Condition', 'Prevention Method'],
                  rows: [
                    ['Mutual Exclusion', 'Make resources shareable whenever possible. Example: Multiple processes can read the same file simultaneously.'],
                    ['Hold and Wait', 'Require a process to request all required resources at once. Example: P1 requests R1 and R2 together.'],
                    ['No Preemption', 'Allow the OS to take resources from a process when necessary.'],
                    ['Circular Wait', 'Assign a fixed order to resources and require processes to request them in that order. Example: R1 → R2 → R3.'],
                  ],
                },
                { type: 'heading', text: 'b. Deadlock Avoidance' },
                {
                  type: 'paragraph',
                  text: '**Deadlock avoidance** means the OS checks each resource request before granting it. A request is granted only if the system remains in a safe state.',
                },
                {
                  type: 'list',
                  items: [
                    'Example: `P1` requests `R2`. OS checks: Will granting `R2` keep the system in a safe state? **Yes** → Grant `R2`. **No** → Make `P1` wait.',
                    '**Important**: **Banker\'s Algorithm** is used for deadlock avoidance when resources have multiple instances.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p27_1.svg',
                  alt: 'Deadlock Avoidance safe-state flowchart for P1 requests R2',
                  title: 'Deadlock Avoidance Flowchart',
                },
                { type: 'heading', text: 'c. Deadlock Detection' },
                {
                  type: 'paragraph',
                  text: '**Deadlock detection** means the OS allows deadlocks to occur but periodically checks whether a deadlock exists.',
                },
                {
                  type: 'list',
                  title: 'Methods',
                  items: [
                    'Resource Allocation Graph (RAG) for single-instance resources.',
                    'Detection algorithms for multiple resource instances.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p27_2.svg',
                  alt: 'Deadlock Detection cycle P1 -> R2 -> P2 -> R1 -> P3 -> P1',
                  title: 'Cycle Detected → Deadlock',
                },
                { type: 'heading', text: 'd. Deadlock Recovery' },
                {
                  type: 'paragraph',
                  text: 'Once a deadlock is detected, the OS takes action to remove it and restore normal execution.',
                },
                { type: 'heading', text: 'a. Process Termination' },
                {
                  type: 'paragraph',
                  text: 'Terminate one or more processes involved in the deadlock.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p27_3.svg',
                  alt: 'Process Termination: Terminate P2 -> Deadlock broken',
                  title: 'Process Termination Example',
                },
                { type: 'heading', text: 'b. Resource Preemption' },
                {
                  type: 'paragraph',
                  text: 'Take a resource from one process and allocate it to another process, if possible.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p27_4.svg',
                  alt: 'Resource Preemption: OS takes R1 from P1 -> R1 given to P2',
                  title: 'Resource Preemption Example',
                },
              ],
            },
            {
              id: 'os-bankers-algorithm',
              title: 'Banker\'s Algorithm & 6 Solved Examples',
              summary:
                'Data Structures (Allocation, Max, Need, Available), Safe vs Unsafe State, Algorithm Steps flowchart, Simple Example, and 6 Examples sheet.',
              blocks: [
                { type: 'heading', text: 'BANKER\'S ALGORITHM' },
                {
                  type: 'paragraph',
                  text: '**Banker\'s Algorithm** is a deadlock avoidance algorithm used by the OS to check whether granting a resource request keeps the system in a safe state.',
                },
                {
                  type: 'list',
                  items: [
                    'Safe state → Grant the request.',
                    'Unsafe state → Make the process wait.',
                  ],
                },
                { type: 'heading', text: 'Why is it called Banker\'s Algorithm?' },
                {
                  type: 'paragraph',
                  text: 'It works like a bank that has limited money and several customers. A bank gives money to a customer only if it can still satisfy all customers eventually. Similarly, the OS allocates resources only if all processes can potentially complete.',
                },
                {
                  type: 'table',
                  title: 'Data Structures',                  headers: ['Term', 'Meaning'],
                  rows: [
                    ['Allocation', 'Resources currently allocated to a process.'],
                    ['Max', 'Maximum resources a process may need.'],
                    ['Need', 'Additional resources required by a process.'],
                    ['Available', 'Resources currently free and available.'],
                  ],
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'Need = Max − Allocation',
                },
                { type: 'heading', text: 'Safe State' },
                {
                  type: 'paragraph',
                  text: 'A state is **safe** if the OS can find an order in which all processes can finish successfully. This order is called a **Safe Sequence**. Example: `P2 → P1 → P3`. If all three processes can complete in this order, the system is in a safe state.',
                },
                { type: 'heading', text: 'Unsafe State' },
                {
                  type: 'paragraph',
                  text: 'A state is **unsafe** if the OS cannot find a safe sequence.',
                },
                {
                  type: 'list',
                  items: [
                    'Processes may remain waiting for resources.',
                    'Deadlock may occur.',
                    'Unsafe state does not mean deadlock has already occurred.',
                  ],
                },
                { type: 'heading', text: 'Basic Steps of Banker\'s Algorithm' },
                {
                  type: 'image',
                  src: '/images/os/c_p28_1.svg',
                  alt: 'Banker\'s Algorithm Flowchart: Request <= Need -> Request <= Available -> Temporary Allocate -> Run Safety Algorithm',
                  title: 'Banker\'s Algorithm Steps',
                },
                { type: 'heading', text: 'Simple Example' },
                {
                  type: 'code',
                  language: 'text',
                  code: `Suppose: Available = 3 resources
For process P1:
• Allocation = 2
• Max = 4

Step 1: Calculate Need
Need = Max - Allocation = 4 - 2 = 2
P1 needs 2 more resources.

Step 2: Check Availability
Available = 3, Need = 2
Since Available ≥ Need, P1 can potentially finish.

Step 3: Release Resources
After P1 finishes, it releases its allocated resources:
Available = Available + Allocation = 3 + 2 = 5
Now, 5 resources are available for other processes.`,
                },
                { type: 'heading', text: 'Banker\'s Algorithm – 6 Examples' },
                {
                  type: 'image',
                  src: '/images/os/p29_1.jpg',
                  alt: 'Banker\'s Algorithm 6 solved examples covering safe sequences, unsafe states, resource requests, and edge cases',
                  title: 'Banker\'s Algorithm – 6 Solved Examples',
                },
              ],
            },
          ],
        },
        {
          id: 'os-memory-management',
          title: '6. Memory Management, Allocation, Swapping & FIFO',
          description:
            'Logical vs Physical Address, Address Binding, MMU, First/Best/Worst/Next Fit Algorithms, Swapping, and FIFO Page Replacement Examples.',
          concepts: [
            {
              id: 'os-addresses-binding-mmu',
              title: 'Logical vs Physical Address, Address Binding & MMU',
              summary:
                'Logical vs Physical Address table, Address Translation, Compile/Load/Execution-Time Binding diagrams, and MMU working.',
              blocks: [
                { type: 'heading', text: 'MEMORY MANAGEMENT' },
                {
                  type: 'paragraph',
                  text: '**Memory Management** is an OS function responsible for managing main memory (RAM). It keeps track of memory usage, allocates memory to processes, and manages address translation.',
                },
                { type: 'heading', text: 'a. Logical Address' },
                {
                  type: 'list',
                  items: [
                    'A logical address is the address generated by the CPU while a program is running.',
                    'Also called a **Virtual Address**.',
                    'Used by the process.',
                    'Not the actual location in RAM.',
                    'Example: CPU generates `Logical Address = 2500`.',
                  ],
                },
                { type: 'heading', text: 'b. Physical Address' },
                {
                  type: 'list',
                  items: [
                    'A physical address is the actual location in RAM where data or instructions are stored.',
                    'Actual address in RAM.',
                    'Used by memory hardware.',
                    'Refers to the real memory location.',
                    'Example: `Physical Address = 8500`.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Logical Address vs Physical Address',                  headers: ['Logical Address', 'Physical Address'],
                  rows: [
                    ['Generated by CPU.', 'Actual location in RAM.'],
                    ['Also called virtual address.', 'Also called real address.'],
                    ['Used by the process.', 'Used by memory hardware.'],
                    ['Not directly the RAM location.', 'Refers to the actual RAM location.'],
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Address Translation**: `CPU → Logical Address → MMU → Physical Address → RAM`. Example: `Logical Address = 2500` → MMU translates it into `Physical Address = 8500`. The process does not need to know the actual physical address.',
                },
                { type: 'heading', text: 'Address Binding' },
                {
                  type: 'paragraph',
                  text: '**Address binding** means mapping a program\'s addresses to actual memory addresses.',
                },
                { type: 'heading', text: 'a. Compile-Time Binding' },
                {
                  type: 'list',
                  items: [
                    'Address is decided during compilation.',
                    'Requires recompilation if the starting memory location changes.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p29_2.svg',
                  alt: 'Compile-Time Binding: Source Code -> Compiler -> Fixed Address',
                  title: 'Compile-Time Binding',
                },
                { type: 'heading', text: 'b. Load-Time Binding' },
                {
                  type: 'list',
                  items: [
                    'Address is decided when the program is loaded into RAM.',
                    'The program can be loaded at different memory locations.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p30_1.svg',
                  alt: 'Load-Time Binding: Program -> Loader -> RAM -> Address assigned',
                  title: 'Load-Time Binding',
                },
                { type: 'heading', text: 'c. Execution-Time Binding' },
                {
                  type: 'list',
                  items: [
                    'Address mapping happens while the program is executing.',
                    'Supports dynamic address translation and virtual memory.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/os/c_p30_2.svg',
                  alt: 'Execution-Time Binding: CPU -> Logical Address -> MMU -> Physical Address -> RAM',
                  title: 'Execution-Time Binding',
                },
                { type: 'heading', text: 'MMU (Memory Management Unit)' },
                {
                  type: 'paragraph',
                  text: '**MMU** is a hardware component that translates logical (virtual) addresses generated by the CPU into physical addresses in RAM.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p30_3.svg',
                  alt: 'MMU Working: CPU -> Logical Address -> MMU -> Physical Address -> RAM',
                  title: 'MMU Working',
                },
                {
                  type: 'list',
                  title: 'Example',
                  items: [
                    'CPU generates `Logical Address = 2500`.',
                    'MMU translates the address.',
                    '`Physical Address = 8500`.',
                    'Data is accessed from RAM at that physical address.',
                  ],
                },
              ],
            },
            {
              id: 'os-memory-allocation-algos',
              title: 'Memory Allocation Algorithms (First, Best, Worst, Next Fit)',
              summary:
                'Variable-sized memory partitioning: First Fit, Best Fit, Worst Fit, and Next Fit with allocation diagrams & advantages/disadvantages.',
              blocks: [
                { type: 'heading', text: 'MEMORY ALLOCATION ALGORITHMS' },
                {
                  type: 'paragraph',
                  text: '**Memory Allocation Algorithms** are techniques used by the OS to select a suitable free memory block (hole) for allocating memory to a process. They are mainly used in **variable-sized memory partitioning**. There are four common algorithms:',
                },
                { type: 'heading', text: 'a. First Fit' },
                {
                  type: 'paragraph',
                  text: 'Allocates a process to the **first** free memory block that is large enough. Example: Free Blocks: `100 MB, 500 MB, 200 MB, 300 MB`, Process Size = `180 MB`. Search from the beginning: `100 MB` → Too small; `500 MB` → Suitable.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p30_4.svg',
                  alt: 'First Fit Allocation: 180 MB allocated to 500 MB block (remaining 320 MB)',
                  title: 'First Fit Allocation',
                },
                {
                  type: 'list',
                  items: [
                    '**Allocation**: 180 MB from the 500 MB block (`Remaining = 500 − 180 = 320 MB`).',
                    '**Advantage**: Fast allocation.',
                    '**Disadvantage**: Can create many small holes near the beginning.',
                  ],
                },
                { type: 'heading', text: 'b. Best Fit' },
                {
                  type: 'paragraph',
                  text: 'Allocates a process to the **smallest** free memory block that is large enough. Example: Free Blocks: `100 MB, 500 MB, 200 MB, 300 MB`, Process Size = `180 MB`. Suitable blocks: `500 MB, 200 MB, 300 MB`.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p30_5.svg',
                  alt: 'Best Fit Allocation: 180 MB allocated to 200 MB block (remaining 20 MB)',
                  title: 'Best Fit Allocation',
                },
                {
                  type: 'list',
                  items: [
                    '**Allocation**: 180 MB from the 200 MB block (`Remaining = 200 − 180 = 20 MB`).',
                    '**Advantage**: Minimizes leftover space for that allocation.',
                    '**Disadvantage**: Can create very small, unusable holes.',
                  ],
                },
                { type: 'heading', text: 'c. Worst Fit' },
                {
                  type: 'paragraph',
                  text: 'Allocates a process to the **largest** available free memory block. Example: Free Blocks: `100 MB, 500 MB, 200 MB, 300 MB`, Process Size = `180 MB`. Largest block = `500 MB`.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p30_6.svg',
                  alt: 'Worst Fit Allocation: 180 MB allocated to 500 MB block (remaining 320 MB)',
                  title: 'Worst Fit Allocation',
                },
                {
                  type: 'list',
                  items: [
                    '**Allocation**: 180 MB from the 500 MB block (`Remaining = 500 − 180 = 320 MB`).',
                    '**Advantage**: Leaves a relatively large remaining free block.',
                    '**Disadvantage**: Can waste large memory blocks on small processes.',
                  ],
                },
                { type: 'heading', text: 'd. Next Fit' },
                {
                  type: 'paragraph',
                  text: '**Next Fit** is similar to First Fit, but it starts searching from the position where the previous allocation ended instead of starting from the beginning. Example: Free Blocks: `100 MB, 500 MB, 200 MB, 300 MB`. Suppose previous search ended near the `500 MB` block; for a new process of `180 MB`, continue searching from the previous position and select the next suitable free block.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p31_1.svg',
                  alt: 'Next Fit Allocation: search starts after 500 MB and allocates 180 MB to 200 MB block (remaining 20 MB)',
                  title: 'Next Fit Allocation',
                },
              ],
            },
            {
              id: 'os-swapping-fifo',
              title: 'Swapping & FIFO (First In First Out) Page Replacement Examples',
              summary:
                'Swapping (Swap Out / Swap In), RAM <-> Disk Swap Space diagram, and FIFO (FCFS) Page Replacement Examples 1 to 4.',
              blocks: [
                { type: 'heading', text: 'SWAPPING' },
                {
                  type: 'paragraph',
                  text: '**Swapping** is a memory management technique in which the OS temporarily moves a process from RAM to disk (swap space) to free memory and brings it back when needed. **Why Do We Need Swapping?** When RAM is almost full, the OS can move a process that is currently not needed to disk.',
                },
                {
                  type: 'image',
                  src: '/images/os/c_p31_2.svg',
                  alt: 'Swapping diagram: RAM (P1, P2, P3, Free) Swap out -> Disk (Swap Space) P4',
                  title: 'Swapping Working',
                },
                {
                  type: 'list',
                  title: 'Working',
                  items: [
                    '**Initially**: `RAM: P1, P2, P3, P4` → RAM is full.',
                    '**Swap Out**: The OS moves `P4` from RAM to disk (`RAM: P1, P2, P3, Free Space`; `Disk: P4`).',
                    '**Swap In**: When `P4` is needed again, the OS brings it back into RAM (`RAM: P1, P2, P3, P4`).',
                  ],
                },
                {
                  type: 'table',
                  title: 'Important Terms',
                  headers: ['Term', 'Meaning'],
                  rows: [
                    ['Swap Out', 'Moving a process from RAM to disk (swap space).'],
                    ['Swap In', 'Bringing a process from disk back into RAM.'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Advantages',
                  items: [
                    'Frees RAM.',
                    'Allows the OS to manage more processes than can fit in RAM simultaneously.',
                    'Helps manage memory pressure.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Disadvantage**: Disk/SSD access is much slower than RAM. Excessive swapping reduces system performance.',
                },
                { type: 'heading', text: 'FIFO (First In First Out) – Page Replacement Examples' },
                {
                  type: 'image',
                  src: '/images/os/p32_1.jpg',
                  alt: 'FIFO Page Replacement 4 worked examples showing frame allocation, Hits (H), Faults (F), and Hit/Miss calculations',
                  title: 'FIFO Page Replacement – 4 Worked Examples',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'dbms',
      title: '3. DBMS',
      description:
        'DBMS Architecture, Data Models & NoSQL, Relational Model, Keys & Constraints, ER Model, Relational Algebra, Functional Dependencies, Normalization (1NF–BCNF), ACID Transactions, Concurrency Control (2PL), Deadlocks & Query Processing.',
      tags: ['DBMS Architecture', 'ER Model', 'Relational Algebra', 'Normalization', 'ACID', '2PL'],
      concepts: [],
      subTopics: [
        {
          id: 'dbms-fundamentals-architecture',
          title: '1. DBMS Fundamentals, RDBMS & Architecture',
          description:
            'Database, DBMS, File System vs DBMS, RDBMS, Table/Tuple/Attribute/Domain/Degree/Cardinality/Schema/Instance, 1/2/3-Tier Architecture, and Internal Architecture.',
          tags: ['Database Concepts', '1-Tier', '2-Tier', '3-Tier', 'Storage Manager'],
          concepts: [
            {
              id: 'dbms-introduction-concepts',
              title: 'Database, DBMS, RDBMS & Core Database Concepts',
              summary:
                'What is Database & DBMS, Why DBMS is needed, File System vs DBMS, RDBMS, and foundational terminology.',
              blocks: [
                { type: 'heading', text: 'What is Database?' },
                {
                  type: 'paragraph',
                  text: 'A **database** is an organized collection of data that can be easily stored, accessed, and managed.',
                },
                { type: 'heading', text: 'What is DBMS?' },
                {
                  type: 'paragraph',
                  text: '**DBMS (Database Management System)** is software used to create, store, retrieve, update, and manage data.',
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Examples of DBMS',
                  text: 'MySQL, Oracle, PostgreSQL, SQL Server.',
                },
                {
                  type: 'list',
                  title: 'Why Do We Need DBMS?',
                  items: [
                    '**Data redundancy**: Same data stored multiple times.',
                    '**Data inconsistency**: Different copies have different values.',
                    '**Difficult data access**: Searching large data is difficult.',
                    '**Security problems**: Unauthorized access to data.',
                    '**Concurrency problems**: Multiple users may modify data incorrectly.',
                    '**Backup and recovery**: Helps restore lost data.',
                  ],
                },
                {
                  type: 'table',
                  title: 'DBMS vs File System',
                  headers: ['File System', 'DBMS'],
                  rows: [
                    ['Data stored in files', 'Data stored in databases'],
                    ['More redundancy', 'Reduced redundancy'],
                    ['Less security', 'Better security'],
                    ['Limited backup and recovery', 'Better backup and recovery'],
                    ['Difficult data management', 'Easier data management'],
                  ],
                },
                { type: 'heading', text: 'RDBMS' },
                {
                  type: 'paragraph',
                  text: '**RDBMS (Relational Database Management System)** stores data in **tables (rows and columns)** where tables are related and connected using **keys**.',
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Examples',
                  text: 'MySQL, Oracle, PostgreSQL.',
                },
                {
                  type: 'table',
                  title: 'Core Database Concepts',
                  headers: ['Concept', 'Meaning', 'Example'],
                  rows: [
                    ['**Table / Relation**', 'Stores data in rows and columns.', '`STUDENT` table'],
                    ['**Row / Tuple**', 'A complete single record in a table.', '`(101, Ravi, CSE)`'],
                    ['**Column / Attribute**', 'A property or field of the data.', '`ID`, `Name`, `Department`'],
                    ['**Domain**', 'Set of valid values allowed for an attribute.', '`Age` → `0` to `120`'],
                    ['**Degree**', 'Number of columns (attributes) in a table.', '`3` columns → `Degree = 3`'],
                    ['**Cardinality**', 'Number of rows (tuples) in a table.', '`100` rows → `Cardinality = 100`'],
                    ['**Schema**', 'Overall structure or design of a database/table.', '`Student(ID, Name, Age, Course)`'],
                    ['**Instance**', 'Actual snapshot of data stored at a particular time.', 'Current rows in `Student`'],
                  ],
                },
              ],
            },
            {
              id: 'dbms-architecture-types',
              title: 'Types of DBMS Architecture & Internal Database Architecture',
              summary:
                'One-Tier, Two-Tier, and Three-Tier DBMS architectures along with Users, Query Processor, and Storage Manager internals.',
              blocks: [
                { type: 'heading', text: 'Types of DBMS Architecture' },
                { type: 'heading', text: 'a. One-Tier Architecture' },
                {
                  type: 'image',
                  src: '/images/dbms/one_tier.svg',
                  alt: 'One-Tier Architecture: User / Application directly connected to Database on same system',
                  title: 'a. One-Tier Architecture',
                },
                {
                  type: 'paragraph',
                  text: 'Client and database reside on the **same system**.',
                },
                {
                  type: 'list',
                  items: [
                    '**Working**: User directly accesses the database.',
                    '**Example**: `SQLite`.',
                    '**Use**: Small applications and development.',
                    '**Advantages**: Simple, low cost.',
                    '**Disadvantages**: Low security, limited scalability.',
                  ],
                },
                { type: 'heading', text: 'b. Two-Tier Architecture' },
                {
                  type: 'image',
                  src: '/images/dbms/two_tier.svg',
                  alt: 'Two-Tier Architecture: Client Application communicating directly with Database Server',
                  title: 'b. Two-Tier Architecture',
                },
                {
                  type: 'paragraph',
                  text: 'Contains a **Client application** + **Database server**.',
                },
                {
                  type: 'list',
                  items: [
                    '**Working**: Client directly communicates with the database server.',
                    '**Example**: Java application + MySQL.',
                    '**Use**: Small to medium applications.',
                    '**Advantages**: Better performance and data sharing.',
                    '**Disadvantages**: Lower security, difficult to manage many clients.',
                  ],
                },
                { type: 'heading', text: 'c. Three-Tier Architecture' },
                {
                  type: 'image',
                  src: '/images/dbms/three_tier.svg',
                  alt: 'Three-Tier Architecture: Client (Presentation Layer) <-> Application Server (Business Logic) <-> Database Server (Data Storage)',
                  title: 'c. Three-Tier Architecture',
                },
                {
                  type: 'paragraph',
                  text: 'Separates the system into **Presentation layer** + **Application layer** + **Database layer**.',
                },
                {
                  type: 'list',
                  items: [
                    '**Working**: Client communicates with the application server, which processes business logic and accesses the database.',
                    '**Example**: React + Spring Boot + MySQL.',
                    '**Use**: Web applications and large systems.',
                    '**Advantages**: Better security, scalability, and maintainability.',
                    '**Disadvantages**: More complex and higher development cost.',
                  ],
                },
                { type: 'heading', text: 'Architecture of Database' },
                {
                  type: 'image',
                  src: '/images/dbms/dbms_architecture.svg',
                  alt: 'Architecture of Database (DBMS): Users & Interfaces, Query Processor, Storage Manager, and Disk Storage',
                  title: 'Architecture of Database (DBMS)',
                },
                { type: 'heading', text: 'Users and Interfaces' },
                {
                  type: 'list',
                  items: [
                    '**Naive users**: Use application interfaces (e.g., tellers, agents, web-users).',
                    '**Application programmers**: Write application programs to access databases.',
                    '**Sophisticated users**: Use query tools to interact with the database (e.g., analysts).',
                    '**DBA (Database Administrator)**: Uses administration tools to manage and control the database.',
                  ],
                },
                { type: 'heading', text: 'Query Processor' },
                {
                  type: 'paragraph',
                  text: 'Processes user queries and retrieves requested data.',
                },
                {
                  type: 'list',
                  items: [
                    '**Compiler and linker**: Converts application programs into object code.',
                    '**DML queries**: Handle `SELECT`, `INSERT`, `UPDATE`, `DELETE`.',
                    '**DDL interpreter**: Processes `CREATE`, `ALTER`, `DROP`.',
                    '**DML compiler and organizer**: Optimizes queries and creates execution plans.',
                    '**Query evaluation engine**: Executes query plans and retrieves the data.',
                  ],
                },
                { type: 'heading', text: 'Storage Manager' },
                {
                  type: 'paragraph',
                  text: 'Manages interaction between the database and disk storage (Actual records, Indices, Data dictionary, and Statistical data).',
                },
                {
                  type: 'list',
                  items: [
                    '**Buffer manager**: Moves data between disk and main memory.',
                    '**File manager**: Manages database files and disk space allocation.',
                    '**Authorization and integrity manager**: Checks user permissions and integrity constraints.',
                    '**Transaction manager**: Manages concurrent transactions and ensures consistency (**ACID**).',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'dbms-models-keys-constraints',
          title: '2. Data Models, Relational Model, Keys & Constraints',
          description:
            'Hierarchical, Network, Relational, OOP & NoSQL Data Models, Relational Model concepts, 6 Keys in DBMS, and 6 Integrity Constraints.',
          tags: ['Data Models', 'NoSQL', 'Relational Model', 'Keys', 'Constraints'],
          concepts: [
            {
              id: 'dbms-data-models',
              title: 'Data Models (Hierarchical, Network, Relational, OOP & NoSQL)',
              summary:
                'How data is organized across Hierarchical, Network, Relational, Object-Oriented, and the four NoSQL data models.',
              blocks: [
                { type: 'heading', text: 'Data Models' },
                { type: 'heading', text: 'a. Hierarchical Data Model' },
                {
                  type: 'paragraph',
                  text: 'Data is organized like a tree structure.',
                },
                {
                  type: 'list',
                  title: 'Structure',
                  items: [
                    'One parent can have many children.',
                    'Relationship → **One-to-Many (1:N)**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/hierarchical_model.svg',
                  alt: 'Hierarchical Data Model tree: Company -> HR (Employees) & IT (Developers)',
                  title: 'a. Hierarchical Data Model',
                },
                { type: 'heading', text: 'b. Network Data Model' },
                {
                  type: 'paragraph',
                  text: 'Data is organized as a network or graph rather than a simple tree.',
                },
                {
                  type: 'list',
                  title: 'Structure',
                  items: [
                    'A child can have multiple parents.',
                    'Supports **many-to-many (M:N)** relationships.',
                    'Student 1 → Course A, Student 1 → Course B, Student 2 → Course A, Student 2 → Course B.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/network_model.svg',
                  alt: 'Network Data Model graph connecting Course A, Course B, Student 1, and Student 2',
                  title: 'b. Network Data Model',
                },
                { type: 'heading', text: 'c. Relational Data Model' },
                {
                  type: 'paragraph',
                  text: 'Data is organized into **tables**.',
                },
                {
                  type: 'table',
                  title: 'Example: STUDENT',
                  headers: ['ID', 'Name', 'Age'],
                  rows: [
                    ['1', 'Ravi', '20'],
                    ['2', 'Sita', '21'],
                  ],
                },
                {
                  type: 'list',
                  title: 'A table contains:',
                  items: [
                    '**Rows**: Records / Tuples.',
                    '**Columns**: Attributes.',
                    'Multiple tables can be connected using keys (**Primary Key** and **Foreign Key**).',
                  ],
                },
                { type: 'heading', text: 'd. Object-Oriented Data Model' },
                {
                  type: 'paragraph',
                  text: 'Data is represented as **objects**, similar to Object-Oriented Programming (OOP).',
                },
                {
                  type: 'list',
                  title: 'An object contains:',
                  items: [
                    '**Attributes**: Data / Properties (e.g., `name = "Ravi"`, `age = 21`, `rollNo = 101`).',
                    '**Methods**: Behaviors / Functions (e.g., `study()`, `attendClass()`).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/oop_model.svg',
                  alt: 'Object-Oriented Data Model showing Object structure and Student Object example',
                  title: 'd. Object-Oriented Data Model',
                },
                { type: 'heading', text: 'e. NoSQL Data Models' },
                {
                  type: 'paragraph',
                  text: '**NoSQL = Not Only SQL**. NoSQL databases are designed to handle:',
                },
                {
                  type: 'list',
                  items: [
                    'Huge amounts of data.',
                    'Flexible schemas.',
                    'Distributed and unstructured or semi-structured data.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/nosql_models.svg',
                  alt: 'Four NoSQL Data Models: Key-Value, Document, Column-Family, and Graph',
                  title: 'e. NoSQL Data Models',
                },
                { type: 'heading', text: 'Key-Value Model' },
                {
                  type: 'paragraph',
                  text: 'Data is stored as **key-value pairs**.',
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `"user101" → "Ravi"
"user102" → "Sita"`,
                },
                { type: 'heading', text: 'Document Model' },
                {
                  type: 'paragraph',
                  text: 'Data is stored as documents, commonly in **JSON-like format**.',
                },
                {
                  type: 'list',
                  items: [
                    '**Example Database**: `MongoDB`',
                    '**Best For**: Web applications and flexible or semi-structured data.',
                  ],
                },
                {
                  type: 'code',
                  language: 'json',
                  code: `{
  "id": 101,
  "name": "Ravi",
  "age": 21,
  "skills": ["Python", "DBMS"]
}`,
                },
                { type: 'heading', text: 'Column-Family Model' },
                {
                  type: 'paragraph',
                  text: 'Data is organized into **column families** (`Student: ID, Name, Age, Department`) rather than traditional relational tables, designed for large-scale distributed storage and processing.',
                },
                {
                  type: 'list',
                  items: [
                    '**Example Database**: `Apache Cassandra`',
                    '**Best For**: Big Data and distributed applications.',
                  ],
                },
                { type: 'heading', text: 'Graph Model' },
                {
                  type: 'paragraph',
                  text: 'Data is represented using **Nodes** (Entities / Objects), **Edges** (Relationships), and **Properties** (details on nodes or edges).',
                },
                {
                  type: 'list',
                  items: [
                    '**Example Graph**: `Ravi`, `Sita`, and `DBMS` are Nodes; `FRIEND_OF` and `STUDIES` are Edges.',
                    '**Example Database**: `Neo4j`',
                    '**Best For**: Social networks and recommendation systems.',
                  ],
                },
              ],
            },
            {
              id: 'dbms-relational-model',
              title: 'Relational Model Concepts',
              summary:
                'Relation, Tuple, Attribute, Domain, Degree, Cardinality, and Relation Schema with annotated table anatomy.',
              blocks: [
                { type: 'heading', text: 'Relational Model' },
                {
                  type: 'paragraph',
                  text: 'The **Relational Model** represents data in the form of **tables (relations)** consisting of rows and columns.',
                },
                {
                  type: 'table',
                  title: 'Relational Model Terminology',
                  headers: ['Term', 'Meaning', 'Example'],
                  rows: [
                    ['**Relation**', 'A table containing related data (`Relation = Table`).', '`STUDENT` table'],
                    ['**Tuple**', 'A single row or record (`Tuple = Row / Record`).', '`(101, Sathya, CSE, 8.5)`'],
                    ['**Attribute**', 'A column or property (`Attribute = Column`).', '`ID`, `Name`, `Branch`, `CGPA`'],
                    ['**Domain**', 'Set of valid values an attribute can take.', '`CGPA` → `[0, 10]`'],
                    ['**Degree**', 'Number of attributes (columns) in a relation.', '`4` columns → `Degree = 4`'],
                    ['**Cardinality**', 'Number of tuples (rows) in a relation.', '`3` records → `Cardinality = 3`'],
                  ],
                },
                { type: 'heading', text: 'Relation Schema' },
                {
                  type: 'paragraph',
                  text: 'A **relation schema** describes the structure (blueprint) of a relation rather than its actual records.',
                },
                {
                  type: 'list',
                  title: 'Syntax & Breakdown',
                  items: [
                    '**Schema Syntax**: `STUDENT (ID, Name, Branch, CGPA)`',
                    '**Relation Name**: `STUDENT`',
                    '**Attributes**: `ID`, `Name`, `Branch`, `CGPA`',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/relation_anatomy.svg',
                  alt: 'STUDENT relation table showing Relation (table), Attributes (columns), and Tuples (rows)',
                  title: 'Relation, Attributes & Tuples',
                },
              ],
            },
            {
              id: 'dbms-keys-constraints',
              title: 'Keys & Constraints in DBMS',
              summary:
                'Super Key, Candidate Key, Primary Key, Alternate Key, Foreign Key, Composite Key, plus NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, and DEFAULT constraints.',
              blocks: [
                { type: 'heading', text: 'Keys in DBMS' },
                {
                  type: 'paragraph',
                  text: 'A **key** is an attribute or a set of attributes used to uniquely identify tuples (rows) in a relation (table).',
                },
                {
                  type: 'list',
                  title: 'Uses of Keys',
                  items: [
                    'Identify records uniquely.',
                    'Establish relationships between tables.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Example (Student_ID uniquely identifies each student)',
                  headers: ['Student_ID', 'Name', 'Branch'],
                  rows: [
                    ['101', 'Sathya', 'CSE'],
                    ['102', 'Rahul', 'ECE'],
                    ['103', 'Ravi', 'CSE'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/keys_types.svg',
                  alt: 'Types of Keys in DBMS and Foreign Key reference between STUDENT and DEPARTMENT',
                  title: 'Types of Keys',
                },
                { type: 'heading', text: 'a. Super Key' },
                {
                  type: 'paragraph',
                  text: 'A **Super Key** is any attribute or combination of attributes that can uniquely identify a tuple in a relation.',
                },
                {
                  type: 'table',
                  title: 'Example: Suppose both ID and Email are unique',
                  headers: ['ID', 'Name', 'Email'],
                  rows: [
                    ['101', 'Sathya', 's@x.com'],
                    ['102', 'Rahul', 'r@x.com'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Super Keys',
                  items: [
                    '`{ID}`',
                    '`{Email}`',
                    '`{ID, Name}`',
                    '`{ID, Email}`',
                    '`{ID, Name, Email}`',
                    '**Important**: A Super Key may contain unnecessary attributes (e.g., `{ID, Name}` — if `ID` alone is enough to identify a student, `Name` is unnecessary).',
                  ],
                },
                { type: 'heading', text: 'b. Candidate Key' },
                {
                  type: 'paragraph',
                  text: 'A **Candidate Key** is a **minimal Super Key**. It uniquely identifies a tuple and contains no unnecessary attributes. Given Super Keys `{ID}`, `{Email}`, `{ID, Email}`, `{ID, Name}`, `{Email, Name}`, the **Candidate Keys** are `{ID}` and `{Email}`.',
                },
                { type: 'heading', text: 'c. Primary Key' },
                {
                  type: 'paragraph',
                  text: 'A **Primary Key** is the Candidate Key selected to uniquely identify tuples in a relation. Example: From Candidate Keys `{ID}`, `{Email}`, we choose `ID` as the Primary Key.',
                },
                {
                  type: 'list',
                  title: 'Properties of Primary Key',
                  items: [
                    'Must be unique.',
                    'Cannot contain `NULL` values.',
                    'Identifies each tuple uniquely.',
                    'Only one Primary Key constraint per table.',
                  ],
                },
                { type: 'heading', text: 'd. Alternate Key' },
                {
                  type: 'paragraph',
                  text: 'Candidate Keys that are **not selected** as the Primary Key are called **Alternate Keys**. Example: From Candidate Keys `{ID}`, `{Email}`, if `Primary Key = ID`, then `Alternate Key = Email`.',
                },
                { type: 'heading', text: 'e. Foreign Key' },
                {
                  type: 'paragraph',
                  text: 'A **Foreign Key** is an attribute (or set of attributes) in one table that references a Candidate Key of another table, commonly its Primary Key.',
                },
                {
                  type: 'table',
                  title: 'Example: STUDENT & DEPARTMENT',
                  headers: ['Student_ID', 'Name', 'Dept_ID (FK)', 'Ref Dept_ID (PK)', 'Dept_Name'],
                  rows: [
                    ['101', 'Sathya', '10', '10', 'CSE'],
                    ['102', 'Rahul', '20', '20', 'ECE'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Purpose of Foreign Key',
                  items: [
                    '`DEPARTMENT.Dept_ID → Primary Key`; `STUDENT.Dept_ID → Foreign Key`.',
                    'Establish relationships between tables.',
                    'Maintain **referential integrity**.',
                  ],
                },
                { type: 'heading', text: 'f. Composite Key' },
                {
                  type: 'paragraph',
                  text: 'A **Composite Key** consists of two or more attributes that together uniquely identify a tuple.',
                },
                {
                  type: 'table',
                  title: 'Example: ENROLLMENT',
                  headers: ['Student_ID', 'Course_ID', 'Grade'],
                  rows: [
                    ['101', 'C01', 'A'],
                    ['101', 'C02', 'B'],
                    ['102', 'C01', 'A'],
                  ],
                },
                {
                  type: 'paragraph',
                  text: '`Student_ID` alone → Not unique. `Course_ID` alone → Not unique. `Student_ID + Course_ID` → Unique. Therefore, **`(Student_ID, Course_ID)` is a Composite Key**.',
                },
                { type: 'heading', text: 'Constraints in DBMS' },
                {
                  type: 'paragraph',
                  text: '**Constraints** are rules applied to table columns to ensure accuracy, validity, and consistency of data in a database.',
                },
                {
                  type: 'image',
                  src: '/images/dbms/constraints_types.svg',
                  alt: 'Six Types of Constraints: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT',
                  title: 'Types of Constraints',
                },
                {
                  type: 'table',
                  title: 'SQL / DBMS Integrity Constraints',
                  headers: ['Constraint', 'Rule / Syntax', 'Example'],
                  rows: [
                    ['**NOT NULL**', 'Column cannot store `NULL` values (`col type NOT NULL`).', '`Name VARCHAR(50) NOT NULL` (every student needs a name)'],
                    ['**UNIQUE**', 'All values in the column must be distinct (`col type UNIQUE`).', '`Email VARCHAR(100) UNIQUE` (no duplicate emails)'],
                    ['**PRIMARY KEY**', 'Uniquely identifies each row (`UNIQUE + NOT NULL`; 1 per table).', '`Student_ID INT PRIMARY KEY`'],
                    ['**FOREIGN KEY**', 'References another table\'s key for referential integrity (`FOREIGN KEY (col) REFERENCES tbl(pk)`).', '`Student.Dept_ID → Department.Dept_ID`'],
                    ['**CHECK**', 'Restricts values to satisfy a boolean condition (`CHECK (cond)`).', '`CHECK (Age >= 18)` (`20` Valid, `10` Invalid)'],
                    ['**DEFAULT**', 'Supplies a default value when omitted (`DEFAULT val`).', '`Status VARCHAR(20) DEFAULT \'Active\'`'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'dbms-er-model',
          title: '3. ER Model & Entity-Relationship Diagrams',
          description:
            'Entities, Strong vs Weak Entities, Relationships (Unary, Binary, Ternary), Cardinality (1:1, 1:N, N:1, M:N), Participation, 6 Attribute Types, and University ER Diagram.',
          tags: ['ER Model', 'Weak Entity', 'Cardinality', 'Attributes', 'ER Diagram'],
          concepts: [
            {
              id: 'dbms-er-entities-relationships',
              title: 'ER Model, Relationships, Cardinality & Participation',
              summary:
                'Entities & Entity Sets, Relationship Degrees (Unary/Binary/Ternary), Mapping Constraints, Total vs Partial Participation, and Strong vs Weak Entities.',
              blocks: [
                { type: 'heading', text: 'ER Model (Entity-Relationship Model)' },
                {
                  type: 'paragraph',
                  text: '**ER = Entity-Relationship**. The ER Model represents the structure of a database visually before creating the actual database so you can understand entities, attributes, and relationships.',
                },
                {
                  type: 'list',
                  title: 'ER Model Structure',
                  items: [
                    'Three main components: **Entity**, **Attribute**, **Relationship**.',
                    'Other important constraints: **Participation** and **Cardinality**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/er_overview.svg',
                  alt: 'ER Model overview: Entity (Strong/Weak), Attribute types, Relationship degrees, Cardinality, and Participation',
                  title: 'ER Model Structure',
                },
                { type: 'heading', text: 'Entity & Entity Set' },
                {
                  type: 'list',
                  items: [
                    '**Entity**: A real-world object that can be uniquely identified (e.g., Student, Teacher, Course, Employee).',
                    '**Entity Type**: Category of entities (`Student`).',
                    '**Individual Entity**: A single instance (`101 – Sathya`).',
                    '**Entity Set**: Collection of all similar entities in the table.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Example: Student Entity Set',
                  headers: ['Student_ID', 'Name'],
                  rows: [
                    ['101', 'Sathya'],
                    ['102', 'Rahul'],
                    ['103', 'Ravi'],
                    ['104', 'Priya'],
                  ],
                },
                { type: 'heading', text: 'Relationship & Relationship Degree' },
                {
                  type: 'paragraph',
                  text: 'A **Relationship** represents an association between two or more entities (e.g., `STUDENT — ENROLLS — COURSE`). The **degree** tells us how many entity sets participate in the relationship.',
                },
                {
                  type: 'image',
                  src: '/images/dbms/er_degrees.svg',
                  alt: 'Unary (Employee Manages Employee), Binary (Student Enrolls Course), and Ternary (Supplier Supplies Product Project) relationships',
                  title: 'Relationship Degrees',
                },
                {
                  type: 'table',
                  title: 'Types of Relationship Degrees',
                  headers: ['Degree Type', 'Meaning', 'Example'],
                  rows: [
                    ['**Unary (Degree = 1)**', 'Only one entity set participates.', '`EMPLOYEE — MANAGES — EMPLOYEE` (one employee manages another)'],
                    ['**Binary (Degree = 2)**', 'Two entity sets participate (most common).', '`STUDENT — ENROLLS — COURSE`'],
                    ['**Ternary (Degree = 3)**', 'Three entity sets participate.', '`SUPPLIER`, `PRODUCT`, `PROJECT` via `SUPPLIES`'],
                  ],
                },
                { type: 'heading', text: 'Cardinality (Mapping Constraints)' },
                {
                  type: 'paragraph',
                  text: '**Cardinality** specifies how many entities of one entity set can be associated with entities of another entity set.',
                },
                {
                  type: 'table',
                  title: 'Cardinality Types',
                  headers: ['Cardinality', 'Meaning', 'Example'],
                  rows: [
                    ['**One-to-One (1:1)**', 'One entity relates to at most one entity on the other side.', '`PERSON (1) — HAS — PASSPORT (1)`'],
                    ['**One-to-Many (1:N)**', 'One entity relates to many entities on the other side.', '`DEPARTMENT (1) — HAS — EMPLOYEE (N)`'],
                    ['**Many-to-One (N:1)**', 'Many entities relate to one entity on the other side.', '`EMPLOYEE (N) — WORKS_FOR — DEPARTMENT (1)`'],
                    ['**Many-to-Many (M:N)**', 'Many entities on both sides relate to each other.', '`STUDENT (M) — ENROLLS — COURSE (N)`'],
                  ],
                },
                { type: 'heading', text: 'Participation Constraints & ER Symbols' },
                {
                  type: 'paragraph',
                  text: '**Participation** tells us whether every entity in a set must participate in a relationship.',
                },
                {
                  type: 'image',
                  src: '/images/dbms/er_participation_symbols.svg',
                  alt: 'Mandatory/Partial vs Optional vs Total Participation lines and standard ER symbols (Entity, Weak Entity, Associative, Relationship, Identifying)',
                  title: 'Participation Lines & ER Symbols',
                },
                {
                  type: 'table',
                  title: 'Participation Types',
                  headers: ['Type', 'Rule', 'Example'],
                  rows: [
                    ['**Total Participation**', 'Every entity must participate (double line).', '`EMPLOYEE — WORKS_FOR — DEPARTMENT` (every employee belongs to a department)'],
                    ['**Partial Participation**', 'Participation is optional for some entities (single line).', '`EMPLOYEE — MANAGES — EMPLOYEE` (some employees do not manage anyone)'],
                  ],
                },
                { type: 'heading', text: 'Strong Entity vs Weak Entity' },
                {
                  type: 'table',
                  title: 'Strong Entity vs Weak Entity Comparison & Examples',
                  headers: ['Aspect', 'Strong Entity', 'Weak Entity'],
                  rows: [
                    ['**Existence**', 'Independent (exists on its own)', 'Dependent on an Owner (Strong) Entity'],
                    ['**Key**', 'Has its own complete Primary Key', 'Has only a Partial Key; needs Owner PK + Partial Key'],
                    ['**Example**', '`STUDENT (Student_ID (PK), Name)`', '`DEPENDENT` via `Employee_ID (Owner PK) + Dependent_Name (Partial Key)`'],
                  ],
                },
              ],
            },
            {
              id: 'dbms-er-attributes-sample',
              title: 'Attributes in ER Model & Sample University ER Diagram',
              summary:
                'Six Attribute Types (Simple, Composite, Single-Valued, Multi-Valued, Derived, Key Attribute) and full University ER Design.',
              blocks: [
                { type: 'heading', text: 'Attributes in ER Model' },
                {
                  type: 'paragraph',
                  text: 'An **Attribute** describes a property or characteristic of an entity (e.g., `STUDENT` has `Student_ID`, `Name`, `Age`, `Branch`, `CGPA`).',
                },
                {
                  type: 'image',
                  src: '/images/dbms/er_attributes.svg',
                  alt: 'Six Types of Attributes (Simple, Composite, Single-Valued, Multi-Valued, Derived, Key Attribute) and oval notations',
                  title: 'Types of Attributes & Notation',
                },
                {
                  type: 'table',
                  title: 'Types of Attributes',
                  headers: ['Attribute Type', 'Meaning', 'Example'],
                  rows: [
                    ['**Simple**', 'Cannot be divided into smaller meaningful parts.', '`Age`, `Gender`, `Salary`'],
                    ['**Composite**', 'Can be divided into smaller sub-attributes.', '`Name` → `First Name`, `Middle Name`, `Last Name`'],
                    ['**Single-Valued**', 'Holds only one value per entity.', '`Student_ID = 101`, `Date_of_Birth = 10-05-2004`'],
                    ['**Multi-Valued**', 'Can hold multiple values for a single entity (double oval).', '`Phone_Numbers` (`9876...`, `9123...`)'],
                    ['**Derived**', 'Value is computed from another stored attribute (dashed oval).', '`Age` calculated from `Date_of_Birth`'],
                    ['**Key Attribute**', 'Uniquely identifies each entity (underlined).', '`Student_ID` (`101`, `102`, `103`)'],
                  ],
                },
                { type: 'heading', text: 'Sample University ER Diagram Task' },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Problem Statement & Explanation',
                  text: 'A university has Departments (each has many Students, 1:N `HAS`). Each Student belongs to only one Department. Students can enroll in many Courses, and each Course can have many Students (M:N `ENROLLS`). Each Course is offered by one Department (1:N `OFFERS`). Entities: `DEPARTMENT`, `STUDENT`, `COURSE`.',
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_er_university.png',
                  alt: 'Complete University ER Sample Task, Explanation & ER Diagram',
                  title: 'Sample University ER Task & ER Diagram',
                },
              ],
            },
          ],
        },
        {
          id: 'dbms-ra-fd-axioms',
          title: '4. Relational Algebra, Functional Dependencies & Armstrong\'s Axioms',
          description:
            'Unary & Binary Relational Algebra operators, Joins, 5 practice RA questions, Functional Dependencies, Trivial/Non-Trivial FD, Attribute Closure, Candidate Keys, and Armstrong\'s Axioms.',
          tags: ['Relational Algebra', 'Joins', 'Functional Dependency', 'Attribute Closure', 'Armstrong Axioms'],
          concepts: [
            {
              id: 'dbms-relational-algebra',
              title: 'Relational Algebra (Unary, Binary, Joins & Questions)',
              summary:
                'Selection, Projection, Rename, Union, Intersection, Set Difference, Cartesian Product, Theta/Equi/Natural Join, and 5 solved RA queries.',
              blocks: [
                { type: 'heading', text: 'Relational Algebra' },
                {
                  type: 'paragraph',
                  text: '**Relational Algebra** is a **procedural query language** used to retrieve and manipulate data from relational databases. It performs operations on relations (tables) and produces a new relation (table) as the result. **Purpose**: To retrieve required data from database tables using different operations.',
                },
                {
                  type: 'image',
                  src: '/images/dbms/rel_algebra_tree.svg',
                  alt: 'Relational Algebra tree: Unary Operations (Selection, Projection, Rename) and Binary Operations (Union, Intersection, Difference, Cartesian Product, Join)',
                  title: 'Classification of Relational Algebra Operations',
                },
                {
                  type: 'table',
                  title: 'Sample Relation: STUDENT',
                  headers: ['ID', 'Name', 'Branch', 'CGPA'],
                  rows: [
                    ['101', 'Sathya', 'CSE', '8.5'],
                    ['102', 'Rahul', 'ECE', '7.8'],
                    ['103', 'Ravi', 'CSE', '9.1'],
                    ['104', 'Priya', 'ECE', '7.2'],
                  ],
                },
                { type: 'heading', text: 'a. Unary Operations' },
                {
                  type: 'paragraph',
                  text: 'Unary operations work on a **single relation (table)**.',
                },
                {
                  type: 'table',
                  title: 'Unary Relational Algebra Operations',
                  headers: ['Operation', 'Syntax', 'Purpose', 'Example & Output'],
                  rows: [
                    ['**Selection (`σ`)**', '`σ_{condition}(Relation)`', 'Chooses **rows** matching a condition.', '`σ_{CGPA > 8}(STUDENT)` → `(101, Sathya, CSE, 8.5)`, `(103, Ravi, CSE, 9.1)`'],
                    ['**Projection (`π`)**', '`π_{col1, col2}(Relation)`', 'Chooses specific **columns**.', '`π_{Name, Branch}(STUDENT)` → Name & Branch columns'],
                    ['**Rename (`ρ`)**', '`ρ_{NewName}(Relation)`', 'Renames a relation or attributes.', '`ρ_{S}(STUDENT)` renames `STUDENT` to `S`'],
                  ],
                },
                { type: 'heading', text: 'b. Binary Operations' },
                {
                  type: 'paragraph',
                  text: 'Binary operations operate on **two relations (tables)** and produce a new relation as the result. (**Union Compatibility Rule** for `∪`, `∩`, `−`: both relations must have the same number of attributes with compatible domains.)',
                },
                {
                  type: 'image',
                  src: '/images/dbms/set_ops_examples.svg',
                  alt: 'Binary Set Operations: Union (A ∪ B), Intersection (A ∩ B), Set Difference (A − B and B − A)',
                  title: 'Union, Intersection & Set Difference Examples',
                },
                {
                  type: 'table',
                  title: 'Binary Relational Algebra Operations',
                  headers: ['Operation', 'Syntax', 'Purpose', 'Example'],
                  rows: [
                    ['**Union (`∪`)**', '`A ∪ B`', 'Combines all distinct tuples present in either relation.', '`{1, 2, 3} ∪ {2, 3, 4, 5} = {1, 2, 3, 4, 5}`'],
                    ['**Intersection (`∩`)**', '`A ∩ B`', 'Returns tuples present in **both** relations.', '`{1, 2, 3} ∩ {2, 3, 4} = {2, 3}`'],
                    ['**Set Difference (`−`)**', '`A − B`', 'Returns tuples in `A` that are **not** in `B`.', '`A − B = {1}`, `B − A = {4}`'],
                    ['**Cartesian Product (`×`)**', '`A × B`', 'Pairs every tuple of `A` with every tuple of `B` (`m × n` rows).', '`{1, 2} × {X, Y, Z}` → 6 pairs: `(1,X), ..., (2,Z)`'],
                  ],
                },
                { type: 'heading', text: 'Join (⋈) in Relational Algebra' },
                {
                  type: 'paragraph',
                  text: 'A **Join** combines related tuples (rows) from two relations based on a join condition to retrieve related data across multiple tables (e.g., `STUDENT ⋈ DEPARTMENT` gives `(101, Sathya, 10, CSE)`).',
                },
                {
                  type: 'table',
                  title: 'Types of Join in Relational Algebra',
                  headers: ['Join Type', 'Syntax', 'Rule / Condition', 'Example'],
                  rows: [
                    ['**a. Theta Join (`⋈_θ`)**', '`A ⋈_{θ} B`', 'Joins using any comparison (`>`, `<`, `=`, `>=`, `<=`, `!=`).', '`A ⋈_{A.Value > B.Value} B` → `(2, 20, 1, 15)`, `(3, 30, 1, 15)`'],
                    ['**b. Equi Join (`⋈`)**', '`A ⋈_{A.col = B.col} B`', 'Theta join restricted to equality (`=`).', '`STUDENT ⋈_{STUDENT.Dept_ID = DEPARTMENT.Dept_ID} DEPARTMENT`'],
                    ['**c. Natural Join (`⋈`)**', '`A ⋈ B`', 'Automatically matches common attribute names without duplicating the column.', '`STUDENT ⋈ DEPARTMENT` → `(ID, Name, Dept_Name)`'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_theta_join.png',
                  alt: 'Theta Join worked example combining Relation A and Relation B on A.Value > B.Value',
                  title: 'Theta Join Example',
                },
                { type: 'heading', text: 'Relational Algebra Practice Questions' },
                {
                  type: 'image',
                  src: '/images/dbms/ex_ra_questions.png',
                  alt: 'Relational Algebra 5 practice questions and expressions',
                  title: 'Relational Algebra Examples (5 Questions)',
                },
                {
                  type: 'table',
                  title: 'Practice Questions & Relational Algebra Expressions',
                  headers: ['Query Goal', 'Relational Algebra Expression'],
                  rows: [
                    ['**Q1**: Names of students older than `20` in `CSE`', '`π_{Name}( σ_{Dept = \'CSE\' ∧ Age > 20}(STUDENT) )`'],
                    ['**Q2**: Names of students enrolled in course `DBMS`', '`π_{Name}( σ_{CName = \'DBMS\'}( (STUDENT ⋈_{STUDENT.SID = ENROLL.SID} ENROLL) ⋈_{ENROLL.CID = COURSE.CID} COURSE ) )`'],
                    ['**Q3**: Student IDs belonging to `CSE` or `ECE`', '`π_{SID}( σ_{Dept = \'CSE\'}(STUDENT) ) ∪ π_{SID}( σ_{Dept = \'ECE\'}(STUDENT) )`'],
                    ['**Q4**: Scholarship students not in `CSE`', '`π_{SID}( σ_{HasScholarship = \'Yes\'}(STUDENT) ) − π_{SID}( σ_{Dept = \'CSE\'}(STUDENT) )`'],
                    ['**Q5**: Students enrolled in **all** `CSE` courses', '`π_{Name}( STUDENT ⋈_{STUDENT.SID = X.SID} (ENROLL ÷ π_{CID}( σ_{Dept = \'CSE\'}(COURSE) )) )`'],
                  ],
                },
              ],
            },
            {
              id: 'dbms-functional-dependencies',
              title: 'Functional Dependencies, Attribute Closure, Candidate Keys & Armstrong\'s Axioms',
              summary:
                'Valid vs Invalid FDs, Trivial vs Non-Trivial FDs, Attribute Closure (4 examples), Candidate Key discovery (6 examples), and Armstrong\'s Axioms & Derived Rules.',
              blocks: [
                { type: 'heading', text: 'Functional Dependency (FD)' },
                {
                  type: 'paragraph',
                  text: 'A **Functional Dependency** describes a relationship between attributes in a table. If one attribute (or set of attributes) determines another attribute, it is called a functional dependency. Example: In `STUDENT(Student_ID, Name, Branch)`, `Student_ID → Name`.',
                },
                {
                  type: 'list',
                  title: 'Expression Syntax: A → B',
                  items: [
                    '**`A` (Determinant)**: Attribute that determines another attribute.',
                    '**`B` (Dependent)**: Attribute whose value is determined by `A`.',
                    '**Meaning**: For every value of `A`, there must be only one corresponding value of `B`.',
                    '**Valid FD**: `Student_ID → Branch` (each `Student_ID` determines one `Branch`).',
                    '**Invalid FD**: `Branch ↛ Student_ID` (multiple students can belong to the same branch).',
                    '**Important Point**: `A → B` does NOT imply `B → A` (`A → B ⇏ B → A`).',
                  ],
                },
                {
                  type: 'table',
                  title: 'Example 1: STUDENT Relation',
                  headers: ['Student_ID', 'Name', 'Dept', 'Dept_HOD'],
                  rows: [
                    ['101', 'Sathya', 'CSE', 'Kumar'],
                    ['102', 'Rahul', 'ECE', 'Ravi'],
                    ['103', 'Ravi', 'CSE', 'Kumar'],
                  ],
                },
                {
                  type: 'list',
                  title: 'STUDENT Functional Dependencies',
                  items: [
                    '**Valid FDs**: `Student_ID → Name`, `Student_ID → Dept`, `Student_ID → Dept_HOD`, `Dept → Dept_HOD`',
                    '**Invalid FD**: `Dept ↛ Student_ID` (same department has multiple students)',
                  ],
                },
                {
                  type: 'table',
                  title: 'Example 2: COURSE Relation',
                  headers: ['Course_ID', 'Course_Name', 'Credits', 'Instructor_ID', 'Instructor_Name'],
                  rows: [
                    ['C01', 'DBMS', '4', '101', 'Sharma'],
                    ['C02', 'OS', '4', '102', 'Verma'],
                    ['C03', 'DSA', '3', '101', 'Sharma'],
                    ['C04', 'CN', '3', '103', 'Singh'],
                  ],
                },
                {
                  type: 'list',
                  title: 'COURSE Functional Dependencies',
                  items: [
                    '**Valid FDs**: `Course_ID → Course_Name`, `Course_ID → Credits`, `Course_ID → Instructor_ID`, `Instructor_ID → Instructor_Name`',
                    '**Invalid FD**: `Instructor_Name ↛ Instructor_ID` (two instructors could share a name)',
                  ],
                },
                { type: 'heading', text: 'Trivial vs Non-Trivial Functional Dependency' },
                {
                  type: 'table',
                  title: 'Trivial vs Non-Trivial FD',
                  headers: ['Type', 'Condition (`X → Y`)', 'Example'],
                  rows: [
                    ['**a. Trivial FD**', '`Y ⊆ X` (RHS is a subset of LHS)', '`{A, B} → A` (`A` is already in `{A, B}`)'],
                    ['**b. Non-Trivial FD**', '`Y ⊈ X` (RHS is not a subset of LHS)', '`Student_ID → Name`'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/trivial_fd_trick.svg',
                  alt: 'Flowchart trick: For X -> Y, if Y is a subset of X -> Trivial FD, else Non-Trivial FD',
                  title: 'Easy Trick: Trivial vs Non-Trivial FD',
                },
                { type: 'heading', text: 'Attribute Closure (X⁺)' },
                {
                  type: 'paragraph',
                  text: 'The **closure** of an attribute set `X`, denoted by `X⁺`, is the set of all attributes that can be determined by `X` using the given Functional Dependencies (FDs).',
                },
                {
                  type: 'list',
                  title: 'Steps to Compute X⁺',
                  items: [
                    'Start with `X⁺ = X`.',
                    'Check the given Functional Dependencies.',
                    'If the LHS of an FD is present in `X⁺`, add its RHS attributes to `X⁺`.',
                    'Repeat until no new attributes can be added.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_closure.png',
                  alt: 'Attribute Closure worked examples 1 to 4 showing step-by-step closure table expansion',
                  title: 'Attribute Closure – Worked Examples (1 to 4)',
                },
                { type: 'heading', text: 'Finding Candidate Keys Using Attribute Closure' },
                {
                  type: 'list',
                  title: 'Steps to Find Candidate Keys',
                  items: [
                    'Select an attribute set `X`.',
                    'Calculate its closure (`X⁺`).',
                    'If `X⁺` contains all attributes, `X` is a **Super Key**.',
                    'Check minimality by removing attributes one at a time.',
                    'If no attribute can be removed, it is a **Candidate Key**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_candidate_1_3.png',
                  alt: 'Finding Candidate Keys Examples 1, 2, 3 using Attribute Closure',
                  title: 'Finding Candidate Keys – Examples 1 to 3',
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_candidate_4_6.png',
                  alt: 'Finding Candidate Keys Examples 4, 5, 6 using Attribute Closure',
                  title: 'Finding Candidate Keys – Examples 4 to 6',
                },
                { type: 'heading', text: 'Armstrong\'s Axioms & Derived Rules' },
                {
                  type: 'paragraph',
                  text: '**Armstrong\'s Axioms** are rules used to derive new Functional Dependencies (FDs) from existing FDs (used for deriving new FDs, Attribute Closure, Candidate Keys, and Normalization).',
                },
                {
                  type: 'list',
                  title: 'Core Axioms',
                  items: [
                    '**Reflexivity**: If `Y ⊆ X`, then `X → Y`. Example: `{A, B} → A`.',
                    '**Augmentation**: If `A → B`, adding the same attribute to both sides gives `AC → BC`.',
                    '**Transitivity**: If `A → B` and `B → C`, then `A → C`.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Derived Rules (Using Armstrong\'s Axioms)',
                  items: [
                    '**Union**: If `A → B` and `A → C`, then `A → BC`.',
                    '**Decomposition**: If `A → BC`, then `A → B` and `A → C`.',
                    '**Pseudotransitivity**: If `A → B` and `BC → D`, then `AC → D`.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'dbms-normalization',
          title: '5. Normalization (1NF, 2NF, 3NF & BCNF)',
          description:
            'Purposes of normalization, Data Anomalies (Insertion, Update, Deletion), 1NF, 2NF (Partial Dependency), 3NF (Transitive Dependency), BCNF, and full decomposition examples.',
          tags: ['Normalization', '1NF', '2NF', '3NF', 'BCNF', 'Anomalies'],
          concepts: [
            {
              id: 'dbms-anomalies-1nf-2nf',
              title: 'Normalization, Anomalies, 1NF & 2NF',
              summary:
                'Why normalization is needed, Insertion/Update/Deletion anomalies, First Normal Form (1NF), and Second Normal Form (2NF) decomposition.',
              blocks: [
                { type: 'heading', text: 'Normalization' },
                {
                  type: 'paragraph',
                  text: '**Normalization** is the process of organizing data into properly structured tables to reduce redundancy and avoid data anomalies.',
                },
                {
                  type: 'list',
                  title: 'Main Purposes',
                  items: [
                    'Reduce data redundancy.',
                    'Avoid data anomalies.',
                    'Improve data integrity.',
                    'Organize data efficiently.',
                  ],
                },
                { type: 'heading', text: 'Problems Without Normalization (Data Anomalies)' },
                {
                  type: 'table',
                  title: 'Types of Data Anomalies',
                  headers: ['Anomaly', 'Problem', 'Example'],
                  rows: [
                    ['**a. Insertion Anomaly**', 'Cannot insert certain data without unrelated data.', 'Cannot add department `AI → Kumar` if department details live inside `STUDENT` and no `AI` student exists yet.'],
                    ['**b. Update Anomaly**', 'Same fact must be updated across multiple rows.', 'Changing `CSE → Kumar` to `Ravi` requires updating every `CSE` row; partial updates cause inconsistency.'],
                    ['**c. Deletion Anomaly**', 'Deleting a row unintentionally deletes other important data.', 'Deleting the only student in `AI` also deletes `AI → Kumar`.'],
                  ],
                },
                { type: 'heading', text: 'First Normal Form (1NF)' },
                {
                  type: 'paragraph',
                  text: 'A relation is in **1NF** if every attribute contains only **atomic (single) values** (no multi-valued or repeating columns).',
                },
                {
                  type: 'table',
                  title: 'Not in 1NF vs In 1NF (Phone split into atomic rows)',
                  headers: ['Table State', 'Student_ID', 'Name', 'Phone'],
                  rows: [
                    ['Not in 1NF', '101', 'Sathya', '9876, 9123'],
                    ['In 1NF (Row 1)', '101', 'Sathya', '9876'],
                    ['In 1NF (Row 2)', '101', 'Sathya', '9123'],
                  ],
                },
                { type: 'heading', text: 'Second Normal Form (2NF)' },
                {
                  type: 'list',
                  items: [
                    '**Rule**: Relation must be in **1NF** and have **no Partial Dependency**.',
                    '**Partial Dependency**: A non-key attribute depends on only part of a composite key (e.g., Primary Key = `(A, B)` and `A → C`).',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Example — Relation Not in 2NF',
                  text: '**Schema**: `ENROLLMENT(Student_ID, Course_ID, Student_Name, Course_Name, Grade)` with **Primary Key** `(Student_ID, Course_ID)`. Here `Student_ID → Student_Name` and `Course_ID → Course_Name` are **Partial Dependencies**, while `(Student_ID, Course_ID) → Grade` is a full dependency.',
                },
                {
                  type: 'list',
                  title: 'Solution — Decomposition into 2NF Tables',
                  items: [
                    '`STUDENT(Student_ID, Student_Name)`',
                    '`COURSE(Course_ID, Course_Name)`',
                    '`ENROLLMENT(Student_ID, Course_ID, Grade)`',
                  ],
                },
              ],
            },
            {
              id: 'dbms-3nf-bcnf',
              title: 'Third Normal Form (3NF) & Boyce-Codd Normal Form (BCNF)',
              summary:
                'Transitive dependency removal in 3NF, strict super-key rule of BCNF, and step-by-step decomposition examples.',
              blocks: [
                { type: 'heading', text: 'Third Normal Form (3NF)' },
                {
                  type: 'list',
                  items: [
                    '**Rule**: Relation must be in **2NF** and have **no Transitive Dependency**.',
                    '**Transitive Dependency**: A non-key attribute depends on another non-key attribute (`Student_ID → Dept_ID` and `Dept_ID → Dept_Name` ⇒ `Student_ID → Dept_Name`).',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'note',
                  title: 'Example — Relation Not in 3NF',
                  text: '**Schema**: `STUDENT(Student_ID, Student_Name, Dept_ID, Dept_Name)` with FDs `Student_ID → Student_Name`, `Student_ID → Dept_ID`, and `Dept_ID → Dept_Name`.',
                },
                {
                  type: 'list',
                  title: 'Solution — Decomposition into 3NF Tables',
                  items: [
                    '`STUDENT(Student_ID, Student_Name, Dept_ID)` → `(101, Sathya, 10)`, `(102, Rahul, 20)`',
                    '`DEPARTMENT(Dept_ID, Dept_Name)` → `(10, CSE)`, `(20, ECE)`',
                  ],
                },
                { type: 'heading', text: 'BCNF – Boyce-Codd Normal Form' },
                {
                  type: 'list',
                  items: [
                    '**Definition**: A stronger normal form than 3NF.',
                    '**Rule**: For every non-trivial Functional Dependency `X → Y`, **`X` must be a Super Key**.',
                    '**Check**: If `X` is a Super Key → Satisfies BCNF; otherwise → **BCNF Violation** (decompose).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_bcnf_decomp.png',
                  alt: 'BCNF Violation & Decomposition example on R(Student, Course, Instructor) into R1(Instructor, Course) and R2(Student, Instructor)',
                  title: 'Example 1 – BCNF Violation & Decomposition',
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_norm_1_2.png',
                  alt: 'Full 6-step normalization examples 1 and 2 for R(A,B,C,D) and R(W,X,Y,Z)',
                  title: 'Normalization Full Worked Examples (1 & 2)',
                },
              ],
            },
          ],
        },
        {
          id: 'dbms-transactions-serializability',
          title: '6. Transactions, ACID, Schedules & Serializability',
          description:
            'Bank transfer transaction, 5 Transaction States, ACID properties + memory trick, COMMIT/ROLLBACK, Serial vs Non-Serial schedules, Conflict & View Serializability, and Precedence Graphs.',
          tags: ['Transactions', 'ACID', 'COMMIT', 'ROLLBACK', 'Schedules', 'Serializability'],
          concepts: [
            {
              id: 'dbms-transactions-acid',
              title: 'Transactions, States, ACID Properties & COMMIT / ROLLBACK',
              summary:
                'Logical unit of work, transaction state transitions, Atomicity, Consistency, Isolation, Durability, and COMMIT/ROLLBACK recovery.',
              blocks: [
                { type: 'heading', text: 'Transactions' },
                {
                  type: 'paragraph',
                  text: 'A **transaction** is a sequence of database operations that performs one logical unit of work (e.g., Bank Transfer: subtract `₹500` from account `A` and add `₹500` to account `B`).',
                },
                {
                  type: 'list',
                  title: 'Transaction Control Actions',
                  items: [
                    '**COMMIT**: If all operations succeed, save changes permanently.',
                    '**ROLLBACK**: If an error occurs, undo all changes back to the consistent state.',
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Transaction Example (T1):
1. Read(A)
2. A = A - 500
3. Write(A)
4. Read(B)
5. B = B + 500
6. Write(B)`,
                },
                {
                  type: 'table',
                  title: 'Transaction States',
                  headers: ['State', 'Meaning'],
                  rows: [
                    ['Active', 'Transaction is executing.'],
                    ['Partially Committed', 'Last operation has executed, but changes are not yet permanently saved.'],
                    ['Committed', 'Transaction completed successfully; changes are permanent.'],
                    ['Failed', 'Transaction cannot continue due to an error or failure.'],
                    ['Aborted', 'Transaction is rolled back and its changes are undone.'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/tx_states.svg',
                  alt: 'Transaction State Transition diagram: Active, Partially Committed, Committed, Failed, Aborted, Terminated',
                  title: 'Transition States in DBMS',
                },
                { type: 'heading', text: 'ACID Properties in DBMS' },
                {
                  type: 'paragraph',
                  text: '**ACID** properties ensure reliable and safe execution of database transactions: **Atomicity**, **Consistency**, **Isolation**, **Durability**.',
                },
                {
                  type: 'image',
                  src: '/images/dbms/tx_bank_acid.svg',
                  alt: 'ACID Properties illustrated with Bank Transfer Atomicity, Consistency sum ₹2000, Isolation, and Durability across crash',
                  title: 'ACID Properties Examples',
                },
                {
                  type: 'list',
                  items: [
                    '**Atomicity – All or Nothing**: A transaction must either complete entirely or not happen at all (if both succeed → `COMMIT`; if any fails → `ROLLBACK`).',
                    '**Consistency – Correct State**: Must take the database from one valid state to another valid state (Total before = `₹1000 + ₹1000 = ₹2000`; Total after = `₹500 + ₹1500 = ₹2000`).',
                    '**Isolation – Independent Execution**: Multiple transactions executing simultaneously should not interfere with each other (`T2` waits or sees only committed data).',
                    '**Durability – Permanent Changes**: Once committed, changes remain permanent even if a system crash occurs.',
                  ],
                },
                {
                  type: 'callout',
                  variant: 'tip',
                  title: 'Memory Trick for ACID',
                  text: '• **A** → All or Nothing\n• **C** → Correct State / Consistent\n• **I** → Independent Execution / Isolation / separate\n• **D** → Permanent effect (`COMMIT` saves; `ROLLBACK` restores previous state on failure).',
                },
              ],
            },
            {
              id: 'dbms-schedules-serializability',
              title: 'Schedules, Conflict & View Serializability & Precedence Graphs',
              summary:
                'Serial vs Non-Serial schedules, Conflict Operations table, Conflict Serializability precedence graph steps & examples, and View Serializability.',
              blocks: [
                { type: 'heading', text: 'Schedules in DBMS' },
                {
                  type: 'paragraph',
                  text: 'A **schedule** is the order in which operations of multiple transactions (`T1`, `T2`) are executed.',
                },
                {
                  type: 'list',
                  title: 'Types of Schedules',
                  items: [
                    '**Serial Schedule (`T1 → T2` or `T2 → T1`)**: One transaction completes entirely before another starts. Always consistent, but slower because transactions wait.',
                    '**Non-Serial Schedule (`T1 → T2 → T1 → T2`)**: Operations of different transactions are interleaved. Improves concurrency & CPU/I/O utilization, but must be serializable to preserve correctness.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/schedules_serial.svg',
                  alt: 'Serial vs Non-Serial schedules, Serializability types (Conflict & View), and Conflict operations rules',
                  title: 'Schedules & Serializability Overview',
                },
                { type: 'heading', text: 'Serializability & Conflict Operations' },
                {
                  type: 'paragraph',
                  text: 'A non-serial schedule is **serializable** if its final outcome matches some valid serial schedule.',
                },
                {
                  type: 'list',
                  title: 'When Do Two Operations Conflict? (All 3 Must Hold)',
                  items: [
                    'They belong to **different transactions** (`T1` and `T2`).',
                    'They access the **same data item** (e.g., `A`).',
                    'At least one of the operations is a **WRITE** (`R-W`, `W-R`, or `W-W`).',
                  ],
                },
                {
                  type: 'table',
                  title: 'Conflict Table',
                  headers: ['Operations', 'Conflict?'],
                  rows: [
                    ['Read – Read (R-R)', 'No'],
                    ['Read – Write (R-W)', 'Yes'],
                    ['Write – Read (W-R)', 'Yes'],
                    ['Write – Write (W-W)', 'Yes'],
                  ],
                },
                { type: 'heading', text: 'Conflict Serializability & Precedence Graph' },
                {
                  type: 'list',
                  title: 'Steps to Check Conflict Serializability',
                  items: [
                    'Create one node for each transaction.',
                    'Find conflicting operations (`R-W`, `W-R`, `W-W` on same item across transactions).',
                    'Add directed edge `T1 → T2` if an operation of `T1` occurs before a conflicting operation of `T2`.',
                    'Check for cycles: **No cycle** → **Conflict Serializable**; **Cycle exists** → **Not Conflict Serializable**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_serializable.png',
                  alt: 'Precedence Graph example showing a Conflict Serializable schedule with no cycle (T1 -> T2)',
                  title: 'Example – Conflict Serializable',
                },
                {
                  type: 'image',
                  src: '/images/dbms/ex_not_serializable.png',
                  alt: 'Precedence Graph example showing a Not Conflict Serializable schedule with a cycle (T1 <-> T2)',
                  title: 'Example – Not Conflict Serializable',
                },
                { type: 'heading', text: 'View Serializability' },
                {
                  type: 'list',
                  items: [
                    '**View serializability** is a broader concept than conflict serializability (schedule is view equivalent to some serial schedule).',
                    'Every **Conflict Serializable** schedule is **View Serializable**.',
                    'Every **View Serializable** schedule is **not necessarily** Conflict Serializable.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'dbms-concurrency-deadlocks-qp',
          title: '7. Concurrency Control, Locking, Deadlocks & Query Processing',
          description:
            'Lost Update, Dirty Read, Non-Repeatable Read, Phantom Read, Shared/Exclusive Locks, 2PL, Strict 2PL, Deadlock handling, and 7-step Query Processing.',
          tags: ['Concurrency Control', '2PL', 'Strict 2PL', 'Deadlock', 'Query Processing'],
          concepts: [
            {
              id: 'dbms-concurrency-locking',
              title: 'Concurrency Problems, Locks (S/X), 2PL & Strict 2PL',
              summary:
                'Four concurrency anomalies, Shared & Exclusive locks with compatibility table, Two-Phase Locking phases, and Strict 2PL.',
              blocks: [
                { type: 'heading', text: 'Concurrency Control & Concurrency Problems' },
                {
                  type: 'list',
                  items: [
                    '**Concurrency**: Multiple transactions executing simultaneously (`T1 → Database ← T2`).',
                    '**Concurrency Control**: Techniques used to coordinate simultaneous transactions and preserve database consistency.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/concurrency_problems.svg',
                  alt: 'Four Concurrency Problems: Lost Update, Dirty Read, Non-Repeatable Read, and Phantom Read examples',
                  title: 'Concurrency Problems',
                },
                {
                  type: 'table',
                  title: 'Types of Concurrency Problems',
                  headers: ['Problem', 'What Happens', 'Example'],
                  rows: [
                    ['**a. Lost Update**', 'One transaction\'s update overwrites another\'s.', '`A = 1000`: `T1` writes `900`, `T2` writes `800` → `T1` update is lost.'],
                    ['**b. Dirty Read**', 'Reading uncommitted changes that are later rolled back.', '`T1` sets `A = 500`, `T2` reads `500`, then `T1` aborts → `T2` has invalid data.'],
                    ['**c. Non-Repeatable Read**', 'Reading the same row twice yields different values.', '`T1` reads `A = 1000`, `T2` commits `A = 800`, `T1` reads `800`.'],
                    ['**d. Phantom Read**', 'Re-running a query finds newly inserted/deleted rows.', 'Second query sees new row `Rahul (CGPA 9.0)` inserted by another transaction.'],
                  ],
                },
                { type: 'heading', text: 'Locking & Two Types of Locks' },
                {
                  type: 'paragraph',
                  text: 'A **Lock** controls access to a data item while a transaction is using it.',
                },
                {
                  type: 'image',
                  src: '/images/dbms/locks_examples.svg',
                  alt: 'Shared Lock (S Lock) multiple concurrent reads allowed vs Exclusive Lock (X Lock) blocking other transactions',
                  title: 'Shared Lock (S) & Exclusive Lock (X)',
                },
                {
                  type: 'list',
                  items: [
                    '**a. Shared Lock (S Lock)**: Used for reading data. Multiple transactions can hold an `S` lock on the same data simultaneously.',
                    '**b. Exclusive Lock (X Lock)**: Used for writing or modifying data. Only one transaction can hold an `X` lock on a data item at a time; others must wait.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Lock Compatibility Matrix',
                  headers: ['Existing Lock \\ New Request', 'New S Lock', 'New X Lock'],
                  rows: [
                    ['S (Shared)', 'Compatible ✓', 'Not Compatible ✗'],
                    ['X (Exclusive)', 'Not Compatible ✗', 'Not Compatible ✗'],
                  ],
                },
                { type: 'heading', text: 'Two-Phase Locking (2PL) & Strict 2PL' },
                {
                  type: 'list',
                  items: [
                    '**2PL (Two-Phase Locking)**: Guarantees conflict serializability using two phases:',
                    '**Growing Phase**: Transaction can acquire locks, but cannot release any lock.',
                    '**Shrinking Phase**: Transaction can release locks, but cannot acquire any new lock.',
                    '**Strict 2PL**: Holds all **Exclusive (`X`) locks** until Commit/Abort — preventing **Dirty Reads** and **Cascading Rollbacks**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/two_pl_strict.svg',
                  alt: '2PL Growing and Shrinking Phases plus Strict 2PL timeline holding Lock-X(A) until Commit/Abort',
                  title: '2PL & Strict 2PL Timeline',
                },
              ],
            },
            {
              id: 'dbms-deadlock-query-processing',
              title: 'Deadlock Handling & Query Processing',
              summary:
                'Deadlock cycle, 4 Necessary Conditions, Prevention/Avoidance/Detection/Recovery, and the 7 steps of Query Processing.',
              blocks: [
                { type: 'heading', text: 'Deadlock in DBMS' },
                {
                  type: 'paragraph',
                  text: '**Deadlock** occurs when two or more transactions wait for each other indefinitely (`T1` locks `A` & wants `B`; `T2` locks `B` & wants `A`), so none of them can continue execution.',
                },
                {
                  type: 'table',
                  title: 'Four Necessary Conditions for Deadlock (All 4 must hold simultaneously)',
                  headers: ['Condition', 'Meaning'],
                  rows: [
                    ['Mutual Exclusion', 'A resource can be held by only one transaction at a time.'],
                    ['Hold and Wait', 'A transaction holds one resource while waiting for another.'],
                    ['No Preemption', 'A resource cannot be forcibly taken away from a transaction.'],
                    ['Circular Wait', 'Transactions form a circular chain of waiting.'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/deadlock_dbms.svg',
                  alt: 'Deadlock cycle T1<->T2 and four handling methods: Prevention, Avoidance, Wait-For Graph Detection, and Abort Recovery',
                  title: 'Deadlock & Four Handling Approaches',
                },
                {
                  type: 'list',
                  title: 'Deadlock Handling Approaches',
                  items: [
                    '**a. Prevention**: Violate at least one necessary condition before execution (e.g., request all required locks at once before starting). Idea: Make deadlock impossible.',
                    '**b. Avoidance**: Grant resources only if future system state remains safe (e.g., **Banker\'s Algorithm**); if unsafe, deny or wait.',
                    '**c. Detection**: Allow deadlock and detect cycles using a **Wait-For Graph** (Node = Transaction; Edge `T1 → T2` means `T1` waits for a resource held by `T2`; Cycle ⇒ Deadlock).',
                    '**d. Recovery**: Break the cycle via **Abort** (terminate transaction & release locks) or **Rollback** (return to an earlier safe state & release locks).',
                  ],
                },
                { type: 'heading', text: 'Query Processing' },
                {
                  type: 'paragraph',
                  text: '**Query Processing** is the process by which a DBMS takes a query, determines how to execute it efficiently, and produces the required result.',
                },
                {
                  type: 'list',
                  title: 'Steps in Query Processing',
                  items: [
                    '**Query**: User submits an SQL query.',
                    '**Parsing**: Checks syntax and semantics of the query.',
                    '**Translation**: Converts the query into Relational Algebra.',
                    '**Optimization**: Selects the most efficient (lowest cost) execution plan.',
                    '**Execution Plan**: Defines the order of operations (Scan, Join, Selection, Projection).',
                    '**Execution**: Executes the plan by accessing database storage.',
                    '**Result**: Returns the final result to the user.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/dbms/query_processing_flow.svg',
                  alt: 'High-level Query Processing flow from User -> SQL Query -> Parser -> Translator -> Optimizer -> Execution Engine <-> Storage -> Result',
                  title: 'Query Processing High-Level Flow',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'computer-networks',
      title: '4. Computer Networks',
      description:
        'Network fundamentals, topologies, transmission modes, devices, OSI & TCP/IP models, physical/data-link/network/transport/application layers, subnetting, routing, security, and performance.',
      tags: ['OSI & TCP/IP', 'Subnetting', 'Routing', 'TCP/UDP', 'DNS/HTTP', 'Security'],
      concepts: [],
      subTopics: [
        {
          id: 'cn-fundamentals-topologies-modes',
          title: '1. Fundamentals, Topologies, Transmission Modes & Devices',
          description:
            'Network basics, 5 components, PAN/LAN/MAN/WAN types, 7 topologies, Simplex/Half/Full Duplex modes, and 9 network devices.',
          concepts: [
            {
              id: 'cn-intro-components-types',
              title: 'Computer Network, Reasons, 5 Components & Types (PAN/LAN/MAN/WAN)',
              summary:
                'What is a Computer Network, 6 main reasons, Sender/Receiver/Message/Medium/Protocol components, and PAN, LAN, MAN, WAN.',
              blocks: [
                { type: 'heading', text: 'What is a Computer Network?' },
                {
                  type: 'paragraph',
                  text: 'A **computer network** is a system of interconnected devices that communicate with each other using communication protocols. They can communicate and share data, resources, and services.',
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example (When you send a message on WhatsApp):
Your Phone → Wi-Fi / Mobile Network → Internet → WhatsApp Server → Friend's Phone`,
                },
                { type: 'heading', text: 'Main Reasons for Computer Network' },
                {
                  type: 'list',
                  items: [
                    '**Data Sharing**: Transfer files and information between computers.',
                    '**Resource Sharing**: Multiple computers can share resources such as printers, storage, Internet connection, and servers.',
                    '**Communication**: Allow users and systems to communicate. Examples: Email, Messaging, Video calls.',
                    '**Remote Access**: Access a computer or service from another location.',
                    '**Centralized Services**: A server can provide services to many computers.',
                    '**Scalability**: Networks allow more devices to be connected as the organization grows.',
                  ],
                },
                { type: 'heading', text: 'Network Components' },
                {
                  type: 'image',
                  src: '/images/cn/c_p01_1.svg',
                  alt: 'Sender -> Message -> Transmission Medium -> Receiver governed by Protocol',
                  title: 'Network Components Flow',
                },
                { type: 'heading', text: 'Sender' },
                {
                  type: 'paragraph',
                  text: 'The **sender** is the device that starts the communication by sending data. **Examples**: Computer, Mobile phone, Server.',
                },
                { type: 'heading', text: 'Receiver' },
                {
                  type: 'paragraph',
                  text: 'The **receiver** is the device that receives the data.',
                },
                { type: 'heading', text: 'Message' },
                {
                  type: 'paragraph',
                  text: 'The **message** is the information/data being transmitted. It can be: Text, Image, Audio, Video, File, Request/response.',
                },
                { type: 'heading', text: 'Transmission Medium' },
                {
                  type: 'list',
                  items: [
                    'The **transmission medium** is the path through which data travels from sender to receiver.',
                    '**Wired**: Twisted-pair cable, Coaxial cable, Fiber-optic cable.',
                    '**Wireless**: Wi-Fi, Radio waves, Microwave.',
                  ],
                },
                { type: 'heading', text: 'Protocol' },
                {
                  type: 'paragraph',
                  text: 'A **protocol** is a set of rules that define how devices communicate.',
                },
                {
                  type: 'list',
                  title: 'It specifies things such as:',
                  items: [
                    'How data is formatted',
                    'How data is transmitted',
                    'How devices identify each other',
                    'How errors are handled',
                    'How communication begins/ends',
                  ],
                },
                {
                  type: 'list',
                  title: 'Examples',
                  items: [
                    '`HTTP` → Web communication',
                    '`TCP` → Reliable transport',
                    '`IP` → Addressing and routing',
                    '`DNS` → Domain-name resolution',
                  ],
                },
                { type: 'heading', text: 'Types of Computer Networks' },
                {
                  type: 'paragraph',
                  text: 'Networks are commonly classified based on their geographical coverage/size.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p01_2.svg',
                  alt: 'Network types scale from Smallest PAN -> LAN -> MAN -> WAN Largest',
                  title: 'PAN → LAN → MAN → WAN',
                },
                { type: 'heading', text: 'PAN – Personal Area Network' },
                {
                  type: 'list',
                  items: [
                    'A **PAN** connects devices around a single person, usually within a few meters.',
                    '**Examples**: Bluetooth, USB connection, Personal hotspot.',
                    '**Range**: Very small, typically a few meters.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p01_3.svg',
                  alt: 'PAN example: Smartphone connected via Bluetooth to Earbuds and Smartwatch',
                  title: 'PAN Example',
                },
                { type: 'heading', text: 'LAN – Local Area Network' },
                {
                  type: 'list',
                  items: [
                    'A **LAN** connects devices within a limited geographical area such as a home, office, computer lab, or office network.',
                    'LAN provides a network within a relatively small area and is commonly privately managed.',
                    '**Range**: Typically up to a few kilometres (e.g., home/office/building).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p02_1.svg',
                  alt: 'LAN example: PC 1, PC 2, PC 3 connected to Switch and Router',
                  title: 'LAN Example',
                },
                { type: 'heading', text: 'MAN – Metropolitan Area Network' },
                {
                  type: 'list',
                  items: [
                    'A **MAN** connects multiple LANs across a city or metropolitan area.',
                    '**Range**: Typically a few tens of kilometres (covers a city or metropolitan area).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p02_2.svg',
                  alt: 'MAN example: College LAN, Company LAN, Bank LAN connected to MAN City Network',
                  title: 'MAN Example',
                },
                { type: 'heading', text: 'WAN – Wide Area Network' },
                {
                  type: 'list',
                  items: [
                    'A **WAN** connects networks over a large geographical area, such as different cities, countries, or continents.',
                    'The Internet is the largest example of a WAN-like interconnected network.',
                    '**Range**: Very large, typically hundreds to thousands of kilometres (across countries/continents).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p02_3.svg',
                  alt: 'WAN example: Hyderabad LAN -> WAN / Internet -> USA LAN',
                  title: 'WAN Example',
                },
              ],
            },
            {
              id: 'cn-topologies',
              title: 'Network Topologies (1 to 7) & Quick Revision',
              summary:
                'Point-to-Point, Bus, Ring, Star, Tree, Mesh, Hybrid topologies, interview Q&A, and Quick Revision table.',
              blocks: [
                { type: 'heading', text: 'NETWORK TOPOLOGIES' },
                {
                  type: 'paragraph',
                  text: '**Network topology** describes the physical or logical arrangement of devices and connections in a network.',
                },
                { type: 'heading', text: 'a. Point-to-Point Topology' },
                {
                  type: 'list',
                  items: [
                    'A direct connection between exactly two devices.',
                    'One dedicated link is used between two devices.',
                    'Example: `Device A ↔ Device B`',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p02_4.svg',
                  alt: 'Point-to-Point Topology: Device A connected directly to Device B',
                  title: 'a. Point-to-Point Topology',                },
                { type: 'heading', text: 'b. Bus Topology' },
                {
                  type: 'list',
                  items: [
                    'All devices share a single backbone cable.',
                    'Data travels through the common backbone.',
                    '**Advantages**: Simple and inexpensive.',
                    '**Disadvantage**: Backbone failure can affect the entire network.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p02_5.svg',
                  alt: 'Bus Topology: PC1, PC2, PC3, PC4 connected to single Backbone',
                  title: 'b. Bus Topology',                },
                { type: 'heading', text: 'c. Ring Topology' },
                {
                  type: 'list',
                  items: [
                    'Each device connects to two neighboring devices, forming a closed loop.',
                    'Data travels around the ring.',
                    '**Disadvantage**: A failure can disrupt communication in a basic ring network.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p02_6.svg',
                  alt: 'Ring Topology: A-B-C-D closed loop',
                  title: 'c. Ring Topology',                },
                { type: 'heading', text: 'd. Star Topology' },
                {
                  type: 'list',
                  items: [
                    'All devices connect to a central device, usually a switch.',
                    'Most common topology in modern LANs.',
                    '**Advantages**: Easy to manage and troubleshoot.',
                    '**Disadvantage**: Central switch failure can affect all connected devices.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p03_1.svg',
                  alt: 'Star Topology: PC1, PC2, PC3, PC4 connected to central Switch',
                  title: 'd. Star Topology',                },
                { type: 'heading', text: 'e. Tree Topology' },
                {
                  type: 'list',
                  items: [
                    'A hierarchical combination of multiple star networks.',
                    'Devices are arranged in parent-child levels.',
                    'Commonly used in large organizations with departments and sub-networks.',
                    '**Key Point**: Hierarchical structure.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p03_2.svg',
                  alt: 'Tree Topology: Core -> Switches -> PCs in hierarchical tree',
                  title: 'e. Tree Topology',                },
                { type: 'heading', text: 'f. Mesh Topology' },
                {
                  type: 'list',
                  items: [
                    'Devices have multiple connections or paths between them.',
                    'Provides high reliability and redundancy.',
                    '**Advantages**: If one link fails, another path may be available; High reliability.',
                    '**Disadvantages**: Expensive; Complex to implement and maintain.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p03_3.svg',
                  alt: 'Mesh Topology: Nodes A, B, C, D fully interconnected',
                  title: 'f. Mesh Topology',                },
                { type: 'heading', text: 'g. Hybrid Topology' },
                {
                  type: 'list',
                  items: [
                    'A combination of two or more different network topologies.',
                    'Example: Combination of Star and Ring topologies.',
                    'Used when different parts of a network have different requirements.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p03_4.svg',
                  alt: 'Hybrid Topology combining Star and Ring topologies',
                  title: 'g. Hybrid Topology',                },
                { type: 'heading', text: 'Important Interview Questions' },
                {
                  type: 'list',
                  items: [
                    '**Which topology is most common in modern LANs?** → Star Topology',
                    '**Which topology provides the highest redundancy?** → Mesh Topology',
                    '**Which topology uses a hierarchical structure?** → Tree Topology',
                    '**Which topology is best?** → It depends on the network requirements.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Quick Revision',
                  headers: ['Requirement', 'Suitable Topology'],
                  rows: [
                    ['Low cost / Simple', 'Bus'],
                    ['Normal LAN / Balanced', 'Star'],
                    ['Hierarchical Network', 'Tree'],
                    ['High Reliability', 'Mesh'],
                    ['Direct connection between 2 devices', 'Point-to-Point'],
                    ['Mixed Requirements', 'Hybrid'],
                  ],
                },
              ],
            },
            {
              id: 'cn-transmission-modes-devices',
              title: 'Transmission Modes & Network Devices (1 to 9)',
              summary:
                'Simplex, Half Duplex, Full Duplex, Comparison table, and NIC, Repeater, Hub, Bridge, Switch, Router, Gateway, AP, Modem.',
              blocks: [
                { type: 'heading', text: 'TRANSMISSION MODES' },
                {
                  type: 'paragraph',
                  text: '**Transmission mode** defines the direction in which data flows between two communicating devices. There are three types:',
                },
                { type: 'heading', text: 'a. Simplex' },
                {
                  type: 'list',
                  items: [
                    'Data flows in only one direction.',
                    'One-way communication.',
                    'The receiver cannot send data back through the same communication channel.',
                    '**Examples**: Keyboard → Computer, Traditional TV broadcast.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p04_1.svg',
                  alt: 'Simplex communication: Sender -> Receiver in one direction only',
                  title: 'a. Simplex Mode',                },
                { type: 'heading', text: 'b. Half Duplex' },
                {
                  type: 'list',
                  items: [
                    'Data can flow in both directions, but not at the same time.',
                    'Two-way communication, one direction at a time.',
                    '**Examples**: Walkie-talkie (When one person talks, the other waits).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p04_2.svg',
                  alt: 'Half Duplex communication: A <-> B one at a time',
                  title: 'b. Half Duplex Mode',                },
                { type: 'heading', text: 'c. Full Duplex' },
                {
                  type: 'list',
                  items: [
                    'Data can flow in both directions simultaneously.',
                    'Two-way communication at the same time.',
                    '**Examples**: Telephone call, Video call, Modern switched Ethernet communication.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p04_3.svg',
                  alt: 'Full Duplex communication: A <-> B simultaneously',
                  title: 'c. Full Duplex Mode',                },
                {
                  type: 'table',
                  title: 'Comparison',
                  headers: ['Simplex', 'Half Duplex', 'Full Duplex'],
                  rows: [
                    ['One-way', 'Two-way', 'Two-way'],
                    ['One direction only', 'One direction at a time', 'Both directions simultaneously'],
                    ['Keyboard, TV', 'Walkie-talkie', 'Telephone, video call'],
                  ],
                },
                { type: 'heading', text: 'NETWORK DEVICES' },
                {
                  type: 'paragraph',
                  text: '**Network devices** are hardware devices used to connect, forward, control, and enable communication between devices in a network.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p04_4.png',
                  alt: 'Network devices flow: NIC -> Repeater -> Hub -> Bridge -> Switch -> Router -> Gateway (+ Modem/AP)',
                  title: 'Network Devices Overview',
                },
                { type: 'heading', text: 'a. NIC (Network Interface Card)' },
                {
                  type: 'list',
                  items: [
                    'A hardware interface that allows a device to connect to a network.',
                    'Can be wired or wireless.',
                    '**Examples**: Ethernet port and Wi-Fi adapter.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p05_1.svg',
                  alt: 'Computer -> NIC -> Network',
                  title: 'a. NIC',                },
                { type: 'heading', text: 'b. Repeater' },
                {
                  type: 'list',
                  items: [
                    'Receives a weakened signal, regenerates it, and sends it forward.',
                    'Used to extend network transmission distance.',
                    'Helps overcome signal attenuation (signal weakening).',
                    'Works at **OSI Layer 1 – Physical Layer**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p05_2.svg',
                  alt: 'Weak Signal -> Repeater -> Regenerated Signal',
                  title: 'b. Repeater',                },
                { type: 'heading', text: 'c. Hub' },
                {
                  type: 'paragraph',
                  text: 'A **Hub** is a basic networking device that connects multiple devices in a LAN and forwards incoming data to all other connected ports.',
                },
                {
                  type: 'list',
                  items: [
                    'Does not identify the destination device.',
                    'Works at **OSI Layer 1 – Physical Layer**.',
                    'Usually operates in half-duplex mode.',
                    '**Example**: If PC1 sends data to PC3 (`PC1 → Hub → PC2, PC3, PC4`), the hub sends the data to all connected devices, and only the intended destination processes it.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p05_3.svg',
                  alt: 'Hub connecting PC1, PC2, PC3, PC4 broadcasting incoming frames',
                  title: 'c. Hub',                },
                { type: 'heading', text: 'd. Bridge' },
                {
                  type: 'list',
                  items: [
                    'Connects two or more LAN segments.',
                    'Forwards or filters frames based on MAC addresses.',
                    'Works at **OSI Layer 2 – Data Link Layer**.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p05_4.svg',
                  alt: 'Working: LAN 1 (PC1, PC2) <-> Bridge <-> LAN 2 (PC3, PC4)',
                  title: 'd. Bridge Working',                },
                { type: 'heading', text: 'e. Switch' },
                {
                  type: 'paragraph',
                  text: 'A **Switch** is a networking device that connects multiple devices in a LAN and forwards Ethernet frames to the correct destination using MAC address.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p05_5.svg',
                  alt: 'Switch connecting PC1, PC2, PC3, PC4 via MAC address table',
                  title: 'e. Switch',                },
                {
                  type: 'list',
                  items: [
                    'Works at **OSI Layer 2 – Data Link Layer**.',
                    'Uses a **MAC Address Table** to identify the port connected to a destination device.',
                    'Modern switches normally support full-duplex communication.',
                    '**Working**: `PC1 → Switch → PC3`. The switch checks the destination MAC address and forwards the frame through the correct port.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Why is a switch better than a hub?',
                  items: [
                    'A hub sends data to all connected ports.',
                    'A switch forwards data to the appropriate destination port.',
                    'Reduces unnecessary traffic and collisions.',
                  ],
                },
                { type: 'heading', text: 'f. Router' },
                {
                  type: 'paragraph',
                  text: 'A **Router** is a networking device that connects different networks and forwards packets between them using IP addresses.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p06_1.svg',
                  alt: 'Router connecting Network 1 (PC1 + Switch) and Network 2 (Switch + PC2)',
                  title: 'f. Router',                },
                {
                  type: 'list',
                  items: [
                    'Works at **OSI Layer 3 – Network Layer**.',
                    'Uses a **Routing Table** to determine the appropriate next hop or outgoing interface.',
                    '**Working**: `Network 1 → Router → Network 2`. The router examines the destination IP address and forwards the packet toward the correct network.',
                  ],
                },
                { type: 'heading', text: 'g. Gateway' },
                {
                  type: 'paragraph',
                  text: 'A **Gateway** acts as an entry and exit point between different networks or systems. It can also perform protocol conversion when different communication protocols are involved.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p06_2.svg',
                  alt: 'Network A -> Gateway -> Network B',
                  title: 'g. Gateway',                },
                {
                  type: 'list',
                  title: 'Why do we need a Gateway?',
                  items: [
                    'Connects different networks or systems.',
                    'Translates between different communication protocols when required.',
                  ],
                },
                { type: 'heading', text: 'h. Access Point (AP)' },
                {
                  type: 'paragraph',
                  text: 'An **Access Point** is a networking device that allows wireless devices to connect to a wired network using Wi-Fi.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p06_3.svg',
                  alt: 'PCs -> Switch -> Access Point <-> Laptop over Wi-Fi connected to Wired Network',
                  title: 'h. Access Point (AP)',                },
                {
                  type: 'list',
                  title: 'Why do we need an Access Point?',
                  items: [
                    'It provides wireless network access.',
                    'Allows laptops, smartphones, and tablets to connect without Ethernet cables.',
                    'Connects wireless devices to the existing wired network.',
                  ],
                },
                { type: 'heading', text: 'i. Modem' },
                {
                  type: 'paragraph',
                  text: 'A **Modem** is a device that converts digital data into signals suitable for transmission over a communication medium and converts received signals back into digital data. `Modem = Modulator + Demodulator`.',
                },
                {
                  type: 'list',
                  title: 'Functions',
                  items: [
                    '**Modulation**: Converts digital data into a suitable signal for transmission.',
                    '**Demodulation**: Converts received signals back into digital data.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p06_4.svg',
                  alt: 'Computer -> Digital Data -> Modem -> Signal -> ISP Network',
                  title: 'i. Modem',                },
                {
                  type: 'paragraph',
                  text: '**Why do we need a Modem?** Computers work with digital data, but some communication technologies require different signal formats for transmission. The modem performs: `Digital → Signal` and `Signal → Digital`.',
                },
              ],
            },
          ],
        },
        {
          id: 'cn-models-physical',
          title: '2. Network Models (OSI & TCP/IP) & Physical Layer',
          description:
            'Protocol layering, OSI 7 layers & data units, TCP/IP 4 layers, Analog vs Digital signals, Signal Characteristics, Transmission Media, Bandwidth, Bit Rate & Latency.',
          concepts: [
            {
              id: 'cn-protocols-osi-tcpip',
              title: 'Protocols, Layering, OSI Model (7 Layers) & TCP/IP Model (4 Layers)',
              summary:
                'Protocol rules, layering benefits, all 7 OSI layers + data units & devices, TCP/IP 4 layers, and OSI vs TCP/IP table.',
              blocks: [
                { type: 'heading', text: 'NETWORK MODELS — Protocol' },
                {
                  type: 'paragraph',
                  text: 'A **protocol** is a set of rules that defines how devices communicate and exchange data over a network. **Example**: When a browser communicates with a web server, both follow the HTTP protocol to understand requests and responses.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p07_1.svg',
                  alt: 'Client (Browser) <-> HTTP Communication Rules <-> Server (Web Server)',
                  title: 'Protocol Example (HTTP)',
                },
                {
                  type: 'list',
                  title: 'Protocol Defines',
                  items: [
                    '**Format**: How data is structured.',
                    '**Order**: Sequence in which messages are exchanged.',
                    '**Meaning**: What each field or message represents.',
                    '**Actions**: What to do when something goes wrong.',
                  ],
                },
                { type: 'heading', text: 'Protocol Layering' },
                {
                  type: 'paragraph',
                  text: '**Protocol layering** divides network communication into multiple layers, where each layer performs a specific task and works with the layers above and below it.',
                },
                {
                  type: 'list',
                  title: 'Why Do We Use Layering?',
                  items: [
                    '**Reduces Complexity**: Each layer handles a specific task.',
                    '**Easy Troubleshooting**: Helps identify the layer where a problem occurs.',
                    '**Modularity**: Changes in one layer do not require redesigning the entire network.',
                    '**Standardization**: Allows different devices, vendors, and systems to communicate using common standards.',
                  ],
                },
                { type: 'heading', text: 'OSI Model (Open Systems Interconnection)' },
                {
                  type: 'list',
                  items: [
                    'The **OSI model** is a 7-layer reference model that explains how data is communicated between devices over a network.',
                    'It is mainly used to understand and standardize networking concepts.',
                    '**Why was OSI introduced?** Networking involves many different tasks. Instead of putting everything into one system, OSI divides communication into 7 layers, with each layer having a specific responsibility.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p07_2.svg',
                  alt: 'OSI Model 7 Layers from 1. Physical up to 7. Application',
                  title: 'OSI Model (7 Layers)',
                },
                { type: 'heading', text: 'Layer 7 — Application Layer' },
                {
                  type: 'paragraph',
                  text: 'Provides network services directly to user applications.',
                },
                {
                  type: 'list',
                  title: 'Main Functions & Protocols',
                  items: [
                    'Supports application-level communication.',
                    'Provides services such as web browsing, email, and file transfer.',
                    '**Examples / Protocols**: `HTTP / HTTPS` (Web), `SMTP` (Sending emails), `FTP` (File transfer), `DNS` (Domain name resolution).',
                  ],
                },
                { type: 'heading', text: 'Layer 6 — Presentation Layer' },
                {
                  type: 'list',
                  items: [
                    'Responsible for the format and representation of data.',
                    '**Translation**: Converts data between different formats.',
                    '**Encryption / Decryption**: Protects data during communication.',
                    '**Compression / Decompression**: Reduces data size and restores it.',
                  ],
                },
                { type: 'heading', text: 'Layer 5 — Session Layer' },
                {
                  type: 'list',
                  items: [
                    'Responsible for establishing and managing communication sessions between applications.',
                    'Session establishment, Session management, Session termination, Synchronization and checkpoints.',
                  ],
                },
                { type: 'heading', text: 'Layer 4 — Transport Layer' },
                {
                  type: 'paragraph',
                  text: 'Provides end-to-end (process-to-process) communication between applications.',
                },
                {
                  type: 'list',
                  items: [
                    '**Main Functions**: Segmentation and reassembly, Reliability, Flow control, Error control, Connection management.',
                    '**TCP (Transmission Control Protocol)**: Connection-oriented, Reliable data delivery.',
                    '**UDP (User Datagram Protocol)**: Connectionless, No built-in reliability, Faster with lower overhead.',
                  ],
                },
                { type: 'heading', text: 'Layer 3 — Network Layer' },
                {
                  type: 'list',
                  items: [
                    'Responsible for logical addressing and routing between different networks.',
                    '**Main Functions**: Logical addressing, Routing, Packet forwarding.',
                    '**Important Protocol**: IP (`IPv4 / IPv6`) · **Address**: IP Address.',
                  ],
                },
                { type: 'heading', text: 'Layer 2 — Data Link Layer' },
                {
                  type: 'list',
                  items: [
                    'Provides node-to-node delivery over a local link or network segment.',
                    '**Main Functions**: Framing, MAC addressing, Error detection, Media access control.',
                    '**Important Technologies / Protocols**: Ethernet, Wi-Fi (IEEE 802.11) · **Address**: MAC Address.',
                  ],
                },
                { type: 'heading', text: 'Layer 1 — Physical Layer' },
                {
                  type: 'list',
                  items: [
                    'Responsible for transmitting raw bits (`0s` and `1s`) over the physical medium.',
                    '**Main Functions**: Transmission of bits, Electrical/optical/radio signaling, Physical connectors and interfaces, Transmission media.',
                    '**Examples**: Ethernet cables, Fiber-optic cables, Radio signals.',
                    '**Remember**: Data moves from Layer 7 to Layer 1 at the sender and from Layer 1 to Layer 7 at the receiver.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Devices at Each Level',
                  items: [
                    'Layer 1 → Hub, Repeater',
                    'Layer 2 → Switch, Bridge',
                    'Layer 3 → Router',
                    'Layer 4 → L4 Firewall / Load Balancer',
                    'Layer 7 → Proxy / Application Gateway',
                  ],
                },
                { type: 'heading', text: 'Data Units at Each OSI Layer' },
                {
                  type: 'paragraph',
                  text: 'As data moves through the OSI layers, it is given different names.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p09_1.png',
                  alt: 'Application/Presentation/Session (DATA) -> Transport (SEGMENT/DATAGRAM) -> Network (PACKET) -> Data Link (FRAME) -> Physical (BITS)',
                  title: 'Data Units Flow Across OSI Layers',
                },
                {
                  type: 'table',
                  headers: ['OSI Layer', 'Data Unit', 'What Is Added / Handled'],
                  rows: [
                    ['7. Application', 'Data', 'Application information'],
                    ['6. Presentation', 'Data', 'Formatting, encryption, compression'],
                    ['5. Session', 'Data', 'Session information'],
                    ['4. Transport', 'Segment / Datagram', 'TCP / UDP header'],
                    ['3. Network', 'Packet', 'IP header'],
                    ['2. Data Link', 'Frame', 'MAC header + trailer'],
                    ['1. Physical', 'Bits', 'Signals (electrical, optical, or radio)'],
                  ],
                },
                { type: 'heading', text: 'TCP/IP Model' },
                {
                  type: 'paragraph',
                  text: '**TCP/IP (Transmission Control Protocol / Internet Protocol)** is the practical networking model used to describe how communication happens across the Internet. It consists of 4 layers.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p09_2.svg',
                  alt: 'TCP/IP Model 4 Layers: 4. Application, 3. Transport, 2. Internet, 1. Network Access',
                  title: 'TCP/IP Model (4 Layers)',
                },
                { type: 'heading', text: 'Layer 4 — Application Layer' },
                {
                  type: 'list',
                  items: [
                    'Provides network services directly to applications.',
                    '**Main Protocols**: `HTTP / HTTPS` (Web communication), `DNS` (Domain name resolution), `SMTP` (Email), `FTP` (File transfer), `SSH` (Remote access).',
                    '**OSI Equivalent**: Application + Presentation + Session layers.',
                  ],
                },
                { type: 'heading', text: 'Layer 3 — Transport Layer' },
                {
                  type: 'list',
                  items: [
                    'Provides process-to-process communication between applications.',
                    '**Main Protocols**: TCP (Transmission Control Protocol), UDP (User Datagram Protocol).',
                    '**OSI Equivalent**: Transport Layer.',
                  ],
                },
                { type: 'heading', text: 'Layer 2 — Internet Layer' },
                {
                  type: 'list',
                  items: [
                    'Responsible for logical addressing and routing packets between networks.',
                    '**Important Protocol**: IP (`IPv4 / IPv6`).',
                    '**OSI Equivalent**: Network Layer.',
                  ],
                },
                { type: 'heading', text: 'Layer 1 — Network Access Layer' },
                {
                  type: 'list',
                  items: [
                    'Responsible for communication over the local network and physical medium.',
                    '**Examples**: Ethernet, Wi-Fi.',
                    '**OSI Equivalent**: Data Link + Physical layers.',
                  ],
                },
                {
                  type: 'table',
                  title: 'OSI vs TCP/IP Model',
                  headers: ['Feature', 'OSI Model', 'TCP/IP Model'],
                  rows: [
                    ['Layers', '7', '4'],
                    ['Type', 'Reference model', 'Practical protocol suite/model'],
                    ['Structure', 'More detailed layer separation', 'Combines some OSI layers'],
                    ['Internet Use', 'Mainly conceptual/reference', 'Widely used in Internet communication'],
                  ],
                },
              ],
            },
            {
              id: 'cn-signals-transmission-media',
              title: 'Physical Layer: Signals, Characteristics & Transmission Media',
              summary:
                'Analog vs Digital Signals, Amplitude/Frequency/Phase characteristics, and Guided vs Unguided Transmission Media.',
              blocks: [
                { type: 'heading', text: 'Physical Layer — Signals' },
                {
                  type: 'paragraph',
                  text: 'A **signal** is the physical representation used to carry data through a communication medium.',
                },
                { type: 'heading', text: 'Analog Signal' },
                {
                  type: 'paragraph',
                  text: 'An **analog signal** is continuous and can have continuously varying values over time.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p09_3.svg',
                  alt: 'Analog Signal continuous sine wave over Time',
                  title: 'Analog Signal',
                },
                {
                  type: 'list',
                  items: [
                    'Continuous waveform',
                    'Values change smoothly over time',
                    '**Example**: Traditional voice signal.',
                  ],
                },
                { type: 'heading', text: 'Digital Signal' },
                {
                  type: 'paragraph',
                  text: 'A **digital signal** uses discrete levels, commonly represented as `0` and `1`.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p10_1.svg',
                  alt: 'Digital Signal discrete square levels 0 and 1 over Time',
                  title: 'Digital Signal',
                },
                {
                  type: 'list',
                  items: [
                    'Discrete values',
                    'Commonly uses binary levels (`0` and `1`)',
                    '**Example**: Data represented as bits in a computer.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Analog vs Digital Signal',
                  headers: ['Analog Signal', 'Digital Signal'],
                  rows: [
                    ['Continuous', 'Discrete'],
                    ['Smooth waveform', 'Separate signal levels'],
                    ['Example: Traditional voice', 'Example: Computer data (0s and 1s)'],
                  ],
                },
                { type: 'heading', text: 'Characteristics of a Signal' },
                { type: 'heading', text: 'A. Amplitude' },
                {
                  type: 'paragraph',
                  text: '**Amplitude** is the maximum strength or height of a signal measured from its reference (zero) level.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p10_2.svg',
                  alt: 'Amplitude diagram showing peak height from zero reference',
                  title: 'A. Amplitude',
                },
                {
                  type: 'list',
                  items: [
                    'Higher amplitude → Stronger signal',
                    'Lower amplitude → Weaker signal',
                  ],
                },
                { type: 'heading', text: 'B. Frequency' },
                {
                  type: 'paragraph',
                  text: '**Frequency** is the number of complete cycles a periodic signal makes per second.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'f = 1 / T',
                  explanation: 'f = Frequency (Hertz / Hz), T = Time period of one complete cycle (seconds). Example: If a signal completes 100 cycles in 1 second, Frequency = 100 Hz. Higher frequency → More cycles per second; Lower frequency → Fewer cycles per second.',
                },
                { type: 'heading', text: 'C. Phase' },
                {
                  type: 'paragraph',
                  text: '**Phase** describes the position of a signal waveform relative to a reference point in time. It tells us where a signal is in its cycle.',
                },
                {
                  type: 'list',
                  items: [
                    'Measured in degrees (°) or radians.',
                    'Same phase → Signals are in phase.',
                    '0° phase difference → Signals are in phase.',
                    '180° phase difference → Signals are in opposite phase.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p10_3.svg',
                  alt: 'Same Phase vs Different Phase waveforms',
                  title: 'C. Phase',
                  caption: 'Example: Two signals can have the same frequency but different phase positions.',
                },
                { type: 'heading', text: 'Transmission Media' },
                {
                  type: 'paragraph',
                  text: '**Transmission medium** is the physical path through which data/signals travel from sender to receiver.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p10_4.svg',
                  alt: 'Transmission Media divided into Guided (Wired) and Unguided (Wireless)',
                  title: 'Transmission Media Types',
                },
                { type: 'heading', text: 'Guided Transmission Media (Wired)' },
                {
                  type: 'paragraph',
                  text: 'Guided media transmit data through physical cables.',
                },
                { type: 'heading', text: 'a. Twisted Pair Cable' },
                {
                  type: 'list',
                  items: [
                    'Consists of two insulated copper wires twisted together.',
                    'Cheap and easy to install.',
                    'Commonly used in Ethernet LANs.',
                    'Example: `Cat5e / Cat6 Ethernet cable`.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p11_1.svg',
                  alt: 'Twisted Pair Cable diagram',
                  title: 'a. Twisted Pair Cable',                },
                { type: 'heading', text: 'b. Coaxial Cable' },
                {
                  type: 'list',
                  items: [
                    'Has a central conductor surrounded by insulation and an outer shield.',
                    'Better shielding than basic twisted pair.',
                    'Used in cable TV and broadband systems.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p11_2.svg',
                  alt: 'Coaxial Cable cross section showing Conductor, Insulation, and Outer Shield',
                  title: 'b. Coaxial Cable',                },
                { type: 'heading', text: 'c. Fiber Optic Cable' },
                {
                  type: 'list',
                  items: [
                    'Uses light pulses to transmit data through optical fibers.',
                    'Very high bandwidth and very low signal loss over long distances.',
                    'More expensive to install than copper cables.',
                    'Example: High-speed Internet connections.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p11_3.svg',
                  alt: 'Fiber Optic Cable transmitting Light pulses between Devices',
                  title: 'c. Fiber Optic Cable',                },
                { type: 'heading', text: 'Unguided Transmission Media (Wireless)' },
                {
                  type: 'paragraph',
                  text: 'Unguided media transmit data through electromagnetic waves without physical cables.',
                },
                { type: 'heading', text: 'a. Radio Waves' },
                {
                  type: 'list',
                  items: [
                    'Can travel through air.',
                    'Used in wireless communication.',
                    '**Examples**: Wi-Fi, Bluetooth, cellular communication.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p11_4.svg',
                  alt: 'Radio Waves antenna broadcasting signals',
                  title: 'a. Radio Waves',                },
                { type: 'heading', text: 'b. Microwaves' },
                {
                  type: 'list',
                  items: [
                    'Usually directional.',
                    'Used for long-distance point-to-point communication.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p11_5.svg',
                  alt: 'Directional Microwave towers communicating point-to-point',
                  title: 'b. Microwaves',                },
                { type: 'heading', text: 'c. Infrared' },
                {
                  type: 'list',
                  items: [
                    'Used for short-range communication.',
                    'Cannot normally pass through walls.',
                    '**Examples**: Remote controls and short-range devices.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p11_6.svg',
                  alt: 'Infrared remote control emitting short-range waves',
                  title: 'c. Infrared',                },
              ],
            },
            {
              id: 'cn-bandwidth-delays',
              title: 'Bandwidth, Bit Rate & Network Delay (Latency)',
              summary:
                'Bandwidth vs Throughput, Bit Rate formula, Transmission/Propagation/Processing/Queuing delays, Total Delay formula, and Interview Q&A.',
              blocks: [
                { type: 'heading', text: 'Bandwidth' },
                {
                  type: 'paragraph',
                  text: '**Bandwidth** is the maximum data-carrying capacity of a communication channel per unit time.',
                },
                {
                  type: 'list',
                  title: 'Common Units',
                  items: [
                    '`bps` – Bits per second',
                    '`Kbps` – Kilobits per second',
                    '`Mbps` – Megabits per second',
                    '`Gbps` – Gigabits per second',
                  ],
                },
                {
                  type: 'list',
                  items: [
                    '**Example**: If an Internet connection has 100 Mbps bandwidth, its theoretical capacity is 100 million bits per second.',
                    '**Bandwidth ≠ Actual Speed**: Bandwidth is the capacity, while actual data successfully delivered is **throughput** (`Throughput = Actual data delivered`).',
                  ],
                },
                { type: 'heading', text: 'Bit Rate' },
                {
                  type: 'paragraph',
                  text: '**Bit rate** is the number of bits transmitted per second over a communication channel. Units: `bps, Kbps, Mbps, Gbps`.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'Bit Rate = Number of Bits Transmitted / Time',
                  explanation: 'Example: If a network transmits 10 million bits in 1 second → Bit Rate = 10 Mbps.',
                },
                { type: 'heading', text: 'Network Delay (Latency)' },
                {
                  type: 'paragraph',
                  text: '**Network delay** is the time taken for data to travel from the sender to the receiver. There are 4 important types of delay: `1. Transmission Delay`, `2. Propagation Delay`, `3. Processing Delay`, `4. Queuing Delay`.',
                },
                { type: 'heading', text: 'a. Transmission Delay' },
                {
                  type: 'paragraph',
                  text: 'Time required to push all bits of a packet onto the transmission link.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'T_trans = Packet Size (bits) / Transmission Rate (bps)',
                  explanation: 'Example: Packet size = 1000 bits, Link rate = 1000 bps → T_trans = 1000 / 1000 = 1 second. Depends on: Packet size, Link bandwidth / transmission rate. Does NOT depend on: Distance.',
                },
                { type: 'heading', text: 'b. Propagation Delay' },
                {
                  type: 'paragraph',
                  text: 'Time required for a signal to travel through the physical medium from sender to receiver.',
                },
                {
                  type: 'formula',
                  label: 'Formula',
                  expression: 'T_prop = Distance / Propagation Speed',
                  explanation: 'Example: Distance = 1000 km = 1 × 10^6 m, Propagation speed = 2 × 10^8 m/s → T_prop = (1 × 10^6) / (2 × 10^8) = 0.005 s = 5 ms. Depends on: Distance, Medium / signal propagation speed. Does NOT depend on: Packet size.',
                },
                { type: 'heading', text: 'c. Processing Delay' },
                {
                  type: 'list',
                  items: [
                    'Time taken by a device such as a router to process a received packet.',
                    'Includes: Checking the packet and header, Detecting errors, Determining the forwarding path.',
                    '**Depends on**: Device and its processing capability.',
                  ],
                },
                { type: 'heading', text: 'd. Queuing Delay' },
                {
                  type: 'list',
                  items: [
                    'Time a packet waits in a queue before being transmitted.',
                    '**Depends on**: Network traffic (load), Queue length, Scheduling mechanism.',
                    '**Important**: Higher network traffic → Higher queuing delay.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Total Network Delay',
                  expression: 'Total Delay = T_trans + T_prop + T_processing + T_queuing',
                },
                { type: 'heading', text: 'Common Interview Questions' },
                {
                  type: 'list',
                  items: [
                    '**Q1. If distance increases, which delay increases?** → Propagation delay, because the signal travels a greater distance.',
                    '**Q2. If packet size increases, which delay increases?** → Transmission delay, assuming the link rate remains constant.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'cn-data-link-layer',
          title: '3. Data Link Layer, Error Detection, Flow Control & Ethernet',
          description:
            'Framing, MAC addressing, Parity, Checksum, CRC, Hamming Code, Stop-and-Wait, Sliding Window, GBN, Selective Repeat, Ethernet & CSMA/CD/CA.',
          concepts: [
            {
              id: 'cn-dll-framing-mac',
              title: 'Data Link Layer Functions, Framing & MAC Addressing',
              summary:
                '5 Data Link Layer functions, Framing diagram, 48-bit MAC address format, and step-by-step switch delivery.',
              blocks: [
                { type: 'heading', text: 'Data Link Layer (Layer 2)' },
                {
                  type: 'paragraph',
                  text: 'The **Data Link Layer** is responsible for node-to-node delivery of frames over a local link or network segment.',
                },
                { type: 'heading', text: 'Main Functions' },
                {
                  type: 'list',
                  items: [
                    '**Framing**: Divides Network-layer packets into frames; a frame contains control information such as MAC addresses and an error-detection field.',
                    '**Physical Addressing**: Uses MAC addresses to identify devices on a local network.',
                    '**Error Detection**: Detects whether a frame was corrupted during transmission (Parity, Checksum, CRC — CRC is widely used in Ethernet).',
                    '**Flow Control**: Prevents a fast sender from overwhelming a slower receiver (Stop-and-Wait, Sliding Window).',
                    '**Media Access Control**: Controls which device can access a shared communication medium (CSMA/CD, CSMA/CA).',
                  ],
                },
                { type: 'heading', text: 'Framing' },
                {
                  type: 'paragraph',
                  text: '**Framing** is the process of dividing a Network-layer packet into manageable Data Link-layer frames for transmission over a link.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p13_1.png',
                  alt: 'Network Layer -> Packet -> Data Link Layer -> Frame -> Physical Layer -> Bits',
                  title: 'Framing Flow',
                },
                { type: 'heading', text: 'Physical Addressing & MAC Address' },
                {
                  type: 'list',
                  items: [
                    'Physical addressing identifies devices on a local network using **MAC addresses**.',
                    '**MAC = Media Access Control**: A link-layer address associated with a network interface, used for communication within a local network.',
                    'It is **48 bits (6 bytes)** long and written in hexadecimal format. Example: `00:1A:2B:3C:4D:5E`.',
                  ],
                },
                {
                  type: 'list',
                  title: 'How MAC Address Works (Suppose PC1 sends a frame to PC2)',
                  items: [
                    'PC1 creates a frame with `Source MAC = MAC A` and `Destination MAC = MAC B`.',
                    'The frame reaches the network switch.',
                    'The switch checks the destination MAC address and forwards the frame through the appropriate port.',
                    'The frame reaches PC2.',
                  ],
                },
              ],
            },
            {
              id: 'cn-error-detection-correction',
              title: 'Error Detection & Correction: Parity, Checksum, CRC & Hamming Code',
              summary:
                'Parity (Even/Odd + 6 Numericals), Checksum (+ 2 Examples), CRC (+ 2 Examples), and Hamming Code (tables + 2 Examples).',
              blocks: [
                { type: 'heading', text: 'Error Detection' },
                {
                  type: 'paragraph',
                  text: '**Error detection** is the process of identifying whether data was corrupted during transmission. **How It Works**: 1. Sender adds error detection information to the data. 2. Data is transmitted through the network. 3. Receiver checks the received data for errors. Techniques: **1. Parity**, **2. Checksum**, **3. CRC (Cyclic Redundancy Check)**.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p13_2.svg',
                  alt: 'Sender -> Data + Error Detection Information -> Network -> Receiver -> Check for errors',
                  title: 'Error Detection Process',
                },
                { type: 'heading', text: 'a. Parity' },
                {
                  type: 'paragraph',
                  text: 'A **parity bit** is an extra bit added to data to detect certain transmission errors.',
                },
                {
                  type: 'list',
                  title: 'Types of Parity',
                  items: [
                    '**Even Parity**: Total number of `1s`, including the parity bit, must be even. Example: Data = `1011001` (four `1s`, already even) → Parity bit = `0` → Transmitted data: `10110010`.',
                    '**Odd Parity**: Total number of `1s`, including the parity bit, must be odd. Example: Data = `1011001` (four `1s`) → Parity bit = `1` → Transmitted data: `10110011`.',
                  ],
                },
                { type: 'heading', text: 'Parity – Practice Numericals' },
                {
                  type: 'image',
                  src: '/images/cn/p14_1.jpg',
                  alt: 'Parity Practice Numericals 1 to 6: finding parity bits, error checking, and extracting original data',
                  title: 'Parity – Practice Numericals',
                },
                { type: 'heading', text: 'b. Checksum' },
                {
                  type: 'paragraph',
                  text: 'A **checksum** is an error-detection technique used to detect accidental changes in data during transmission. The sender calculates a checksum value from the data and sends it along with the data; the receiver performs the same calculation and compares the results.',
                },
                {
                  type: 'list',
                  title: 'How It Works',
                  items: [
                    '**At Sender**: 1. Perform a checksum calculation on the data. 2. Send the data along with the calculated checksum.',
                    '**At Receiver**: 1. Receive data and checksum. 2. Perform the same checksum calculation on received data. 3. Compare calculated checksum with received checksum. 4. If they match, no error; if they differ, an error is detected.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Uses of Checksum',
                  items: [
                    '**IP (IPv4)**: Detects errors in the IP header only.',
                    '**TCP**: Detects errors in the TCP header and data.',
                    '**UDP**: Detects errors in the UDP header and data.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/p14_2.jpg',
                  alt: 'Checksum worked examples 1 and 2 showing 8-bit 1s complement addition, end-around carry, and receiver verification',
                  title: 'Checksum – Worked Examples',
                },
                { type: 'heading', text: 'c. CRC (Cyclic Redundancy Check)' },
                {
                  type: 'paragraph',
                  text: '**CRC** is an error-detection technique that uses polynomial-based division to calculate a check value called the **CRC remainder**.',
                },
                {
                  type: 'list',
                  title: 'How It Works',
                  items: [
                    'Sender calculates the CRC remainder from the data.',
                    'Appends the CRC value to the data.',
                    'Sends the data along with the CRC.',
                    'Receiver performs a CRC check on the received data.',
                    'If the check fails, an error is detected.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Uses**: Ethernet frames use **FCS (Frame Check Sequence)** based on CRC for error detection.',
                },
                {
                  type: 'image',
                  src: '/images/cn/p15_1.jpg',
                  alt: 'CRC worked examples 1 and 2 showing polynomial modulo-2 binary division and receiver error detection',
                  title: 'CRC – Worked Examples',
                },
                { type: 'heading', text: 'Hamming Code' },
                {
                  type: 'paragraph',
                  text: '**Hamming Code** is an error-control technique used to detect and correct bit errors during data transmission.',
                },
                {
                  type: 'list',
                  title: 'Main Purpose & Parity Bit Positions',
                  items: [
                    'Corrects single-bit errors.',
                    'Standard Hamming code can detect up to 2-bit errors, while correcting 1 and detecting 2 requires extended Hamming code (SECDED).',
                    '**Parity Bit Positions (powers of 2)**: `1, 2, 4, 8, 16, ...` (Other positions are used for data bits).',
                  ],
                },
                {
                  type: 'table',
                  title: 'Example: 7-bit Hamming Code (`P1, P2, P4` = Parity bits; `D1, D2, D3, D4` = Data bits)',
                  headers: ['Position', '1', '2', '3', '4', '5', '6', '7'],
                  rows: [
                    ['Bit', 'P1', 'P2', 'D1', 'P4', 'D2', 'D3', 'D4'],
                  ],
                },
                {
                  type: 'table',
                  title: 'Parity Bit Checking Positions',
                  headers: ['Parity Bit', 'Checks Positions'],
                  rows: [
                    ['P1', '1, 3, 5, 7'],
                    ['P2', '2, 3, 6, 7'],
                    ['P4', '4, 5, 6, 7'],
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/p15_2.jpg',
                  alt: 'Hamming Code worked examples 1 and 2 showing encoding with parity bits and single-bit error detection and correction',
                  title: 'Hamming Code – Worked Examples',
                },
              ],
            },
            {
              id: 'cn-flow-error-control',
              title: 'Flow Control & ARQ Protocols (Stop-and-Wait, Sliding Window, GBN, SR)',
              summary:
                'Flow Control, Stop-and-Wait, Sliding Window (Steps 1–6), Stop-and-Wait ARQ, Go-Back-N ARQ, and Selective Repeat ARQ.',
              blocks: [
                { type: 'heading', text: 'Flow Control' },
                {
                  type: 'paragraph',
                  text: '**Flow control** is a mechanism that prevents a fast sender from overwhelming a slow receiver. It regulates the data transmission rate so that the receiver can process incoming data without buffer overflow or data loss.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p16_1.svg',
                  alt: 'Fast Sender (100 Mbps) -> Flow Control -> Slow Receiver (10 Mbps)',
                  title: 'Flow Control',
                  caption: 'Example: Sender = 100 Mbps, Receiver = 10 Mbps. Without flow control, the receiver cannot process all incoming data.',
                },
                { type: 'heading', text: 'Stop-and-Wait Flow Control' },
                {
                  type: 'paragraph',
                  text: 'In **Stop-and-Wait**, the sender sends one frame at a time and waits for an **ACK (Acknowledgement)** from the receiver before sending the next frame.',
                },
                {
                  type: 'list',
                  title: 'How It Works',
                  items: [
                    'Sender sends Frame 1.',
                    'Receiver receives Frame 1.',
                    'Receiver sends an ACK.',
                    'Sender receives the ACK.',
                    'Sender sends the next frame.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p16_2.svg',
                  alt: 'Stop-and-Wait diagram: Frame 1 / ACK / Frame 2 / ACK / Frame 3 / ACK',
                  title: 'Stop-and-Wait Flow Control',
                },
                { type: 'heading', text: 'Sliding Window Flow Control' },
                {
                  type: 'paragraph',
                  text: '**Sliding Window** is a flow control technique in which the sender can transmit multiple frames before receiving acknowledgements, depending on the allowed window size. It improves efficiency by reducing the need to wait after every frame.',
                },
                {
                  type: 'image',
                  src: '/images/cn/p16_3.jpg',
                  alt: 'Sliding Window Flow Control Steps 1 to 6 showing window transmission, ACK, sliding forward, frame loss, and retransmission',
                  title: 'Sliding Window Flow Control – Steps',
                },
                { type: 'heading', text: 'Error Control – Stop-and-Wait ARQ' },
                {
                  type: 'paragraph',
                  text: '**ARQ = Automatic Repeat reQuest**. **Stop-and-Wait ARQ** is an error-control technique that retransmits a frame when it is lost or corrupted during transmission. It combines: Stop-and-Wait, ACK (Acknowledgement), Timeout, Retransmission.',
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Steps:
1. Sender sends a frame.
2. Receiver checks the frame.
3. If correct → sends ACK.
4. If frame is lost/corrupted → ACK is not received.
5. Sender waits until timeout.
6. Sender retransmits the frame.`,
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p17_1.png',
                  alt: 'Stop-and-Wait ARQ diagram: normal operation, lost frame timeout, and lost ACK sequence numbers',
                  title: 'Stop-and-Wait ARQ & Sequence Numbers',
                },
                { type: 'heading', text: 'Go-Back-N ARQ (GBN)' },
                {
                  type: 'paragraph',
                  text: '**GBN = Go-Back-N Automatic Repeat reQuest**. **Go-Back-N ARQ** is an error-control technique in which the sender can transmit multiple frames without waiting for individual ACKs. If a frame is lost or corrupted, the sender retransmits the missing frame and all subsequent frames in the current window.',
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example:
Sender transmits: 1 → 2 → 3 → 4 → 5
Suppose Frame 3 is lost: 1 → 2 → 3 ✗ → 4 → 5
1. Receiver detects that Frame 3 is missing.
2. Receiver discards subsequent out-of-order frames (4 and 5).
3. Sender identifies the missing frame through acknowledgements or timeout.
4. Sender retransmits Frame 3 and all subsequent frames.
Retransmission: 3 → 4 → 5`,
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p18_1.svg',
                  alt: 'Go-Back-N ARQ diagram: Frame 3 lost, frames 4 and 5 discarded, sender resends 3, 4, 5',
                  title: 'Go-Back-N ARQ Diagram',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p18_2.svg',
                  alt: 'Go-Back-N (GBN) ARQ 5-step example summary',
                  title: 'Go-Back-N (GBN) ARQ Example Summary',
                },
                { type: 'heading', text: 'Selective Repeat ARQ (SR)' },
                {
                  type: 'paragraph',
                  text: '**SR = Selective Repeat Automatic Repeat reQuest**. **Selective Repeat ARQ** is an error-control technique in which the sender can transmit multiple frames, and if a frame is lost or corrupted, **only that specific frame** is retransmitted.',
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example:
Sender transmits: 1 → 2 → 3 → 4 → 5
Suppose Frame 3 is lost: 1 ✓ → 2 ✓ → 3 ✗ → 4 → 5
1. Receiver detects that Frame 3 is missing.
2. Receiver accepts and buffers Frames 4 and 5.
3. Receiver sends acknowledgements for correctly received frames.
4. Sender retransmits only Frame 3.
5. Receiver arranges the frames in the correct order.
Retransmission: 3`,
                },
              ],
            },
            {
              id: 'cn-ethernet-csma',
              title: 'Ethernet, Frame Structure, Collision, CSMA, CSMA/CD & CSMA/CA',
              summary:
                'IEEE 802.3 Ethernet, Ethernet Frame fields & size, Collision, CSMA flowchart, CSMA/CD (Ethernet), CSMA/CA (Wi-Fi), and comparison table.',
              blocks: [
                { type: 'heading', text: 'Ethernet (IEEE 802.3)' },
                {
                  type: 'paragraph',
                  text: '**Ethernet** is a widely used LAN networking technology that defines how devices communicate over wired networks (Standardized as IEEE 802.3).',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p19_1.svg',
                  alt: 'PC1 -- Ethernet Cable -- Switch -- Ethernet Cable -- PC2',
                  title: 'Ethernet LAN Connection',
                },
                {
                  type: 'list',
                  title: 'How Ethernet Works',
                  items: [
                    'PC1 sends an Ethernet frame to the switch.',
                    'The switch checks the destination MAC address.',
                    'The switch forwards the frame to PC2.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Where Does Ethernet Operate?',
                  items: [
                    '**Data Link Layer (Layer 2)**: Defines Ethernet frames and MAC addressing.',
                    '**Physical Layer (Layer 1)**: Defines electrical/optical signals used to transmit data.',
                  ],
                },
                { type: 'heading', text: 'Ethernet Frame' },
                {
                  type: 'paragraph',
                  text: 'An **Ethernet frame** is the Layer 2 data unit used to carry a Network-layer packet.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p19_2.svg',
                  alt: 'Ethernet Frame fields: Destination MAC (6B), Source MAC (6B), Type (2B), Data (46-1500B), FCS (4B)',
                  title: 'Ethernet Frame Format',
                },
                {
                  type: 'table',
                  headers: ['Field', 'Size', 'Purpose'],
                  rows: [
                    ['Destination MAC', '6 bytes', 'Identifies the receiver'],
                    ['Source MAC', '6 bytes', 'Identifies the sender'],
                    ['Type (EtherType)', '2 bytes', 'Identifies the protocol, such as IPv4 or IPv6'],
                    ['Data (Payload)', '46–1500 bytes', 'Carries the Network-layer packet'],
                    ['FCS', '4 bytes', 'Detects transmission errors using CRC'],
                  ],
                },
                {
                  type: 'list',
                  title: 'Ethernet Frame Size (Standard Ethernet)',
                  items: [
                    '**Minimum frame size**: 64 bytes.',
                    '**Maximum frame size**: 1518 bytes.',
                    '**Note**: These sizes exclude the 8-byte Preamble and Start Frame Delimiter (SFD).',
                  ],
                },
                { type: 'heading', text: 'Collision & CSMA (Carrier Sense Multiple Access)' },
                {
                  type: 'list',
                  items: [
                    '**Collision**: Occurs when two or more devices transmit data over the same shared medium at the same time, causing signal interference.',
                    '**CSMA**: A medium-access control method in which devices listen to the shared medium before transmitting to reduce collisions.',
                    'If PC1, PC2, PC3 share the same cable and transmit simultaneously, signals collide. CSMA makes devices listen before transmitting.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p19_3.svg',
                  alt: 'How CSMA Works flowchart: Sense medium -> Is it busy? YES Wait / NO Transmit',
                  title: 'How CSMA Works',
                },
                {
                  type: 'paragraph',
                  text: 'CSMA reduces collisions but cannot completely eliminate them because two devices may find the medium idle at nearly the same time. **Types of CSMA**: **CSMA/CD (Collision Detection)** and **CSMA/CA (Collision Avoidance)**.',
                },
                { type: 'heading', text: 'CSMA/CD (Collision Detection)' },
                {
                  type: 'paragraph',
                  text: '**CSMA/CD** = Carrier Sense Multiple Access with Collision Detection. Used in traditional shared, half-duplex Ethernet to detect and handle collisions.',
                },
                {
                  type: 'list',
                  title: 'How It Works',
                  items: [
                    '**Sense the Medium**: Check whether the channel is busy or idle.',
                    '**If Busy**: Wait until the channel becomes available.',
                    '**If Idle**: Start transmitting the frame.',
                    '**Detect Collision**: Check whether another device transmits simultaneously.',
                    '**Send JAM Signal**: If a collision occurs, send a jam signal to notify other devices.',
                    '**Backoff**: Wait for a random amount of time before retrying.',
                    '**Retransmit**: Sense the medium again and retransmit the frame.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Binary Exponential Backoff**: The possible waiting time increases after repeated collisions.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p20_1.svg',
                  alt: 'CSMA/CD flowchart: Sense medium -> Idle? -> Transmit -> Detect collision? -> Send jam signal -> Random backoff -> Retry',
                  title: 'CSMA/CD Flowchart',
                },
                { type: 'heading', text: 'CSMA/CA (Collision Avoidance)' },
                {
                  type: 'paragraph',
                  text: '**CSMA/CA** = Carrier Sense Multiple Access with Collision Avoidance. Used mainly in **Wi-Fi (IEEE 802.11)** to reduce the chances of collisions.',
                },
                {
                  type: 'paragraph',
                  text: '**Why Collision Avoidance Instead of Detection?** In wireless networks, a device cannot reliably detect a collision while transmitting because its own transmitted signal is much stronger than incoming signals. Therefore, Wi-Fi tries to avoid collisions before transmission.',
                },
                {
                  type: 'list',
                  title: 'How It Works',
                  items: [
                    '**Sense**: Device checks whether the wireless channel is busy or idle.',
                    '**Wait**: If busy, it waits until the channel becomes idle.',
                    '**Random Backoff**: Selects a random waiting time to reduce simultaneous transmissions.',
                    '**Transmit**: Sends the frame after the backoff period.',
                    '**ACK**: Receiver sends an acknowledgement if the frame is received successfully.',
                    '**Retry**: If no ACK is received, the sender assumes transmission failed and retries with a larger backoff.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p21_1.svg',
                  alt: 'CSMA/CA flowchart: Sense channel -> IFS wait -> Random Backoff -> Transmit -> Wait for ACK',
                  title: 'CSMA/CA Flowchart',
                },
                {
                  type: 'table',
                  title: 'CSMA/CD vs CSMA/CA',
                  headers: ['CSMA/CD', 'CSMA/CA'],
                  rows: [
                    ['Collision Detection', 'Collision Avoidance'],
                    ['Traditional shared Ethernet', 'Wi-Fi'],
                    ['Detects collisions', 'Tries to prevent collisions'],
                    ['Collision → Detect → Backoff', 'Sense → Backoff → Transmit'],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'cn-network-layer-routing-subnetting',
          title: '4. Network Layer, IPv4/IPv6, Routing & Subnetting',
          description:
            'IPv4 & IPv6, Address Classes, Public vs Private, Static vs Dynamic, Shortest Path, Dijkstra, Distance Vector, Link State, Subnetting & Network Protocols.',
          concepts: [
            {
              id: 'cn-network-layer-ipv4-ipv6',
              title: 'Network Layer, IPv4 Classes, Public/Private IP & IPv6',
              summary:
                'Layer 3 functions, MAC vs IP, IPv4 features/classes, Private ranges, Static vs Dynamic IP, IPv6 format/shortening, and IPv4 vs IPv6.',
              blocks: [
                { type: 'heading', text: 'Network Layer (Layer 3)' },
                {
                  type: 'paragraph',
                  text: 'The **Network Layer** is responsible for delivering packets from the source network to the destination network.',
                },
                {
                  type: 'list',
                  title: 'Main Functions',
                  items: [
                    '**Logical Addressing**: Uses IP addresses to identify devices and networks.',
                    '**Routing**: Determines the best path for a packet.',
                    '**Packet Forwarding**: Sends packets to the next hop using a router.',
                    '**Internetworking**: Connects different networks for communication.',
                    '**Fragmentation**: In IPv4, divides large packets into smaller fragments when required by the outgoing link\'s MTU.',
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Routing** = Deciding the path · **Forwarding** = Sending the packet to the next hop.',
                },
                { type: 'heading', text: 'Logical Addressing & MAC vs IP Address' },
                {
                  type: 'list',
                  items: [
                    'Logical addressing identifies devices using IP addresses and supports communication across different networks.',
                    'IP addresses can change when a device connects to another network. Examples: Home `192.168.1.10`, College `10.10.20.15`.',
                  ],
                },
                {
                  type: 'table',
                  title: 'MAC Address vs IP Address',
                  headers: ['MAC Address', 'IP Address'],
                  rows: [
                    ['Layer 2', 'Layer 3'],
                    ['Physical addressing', 'Logical addressing'],
                    ['Used for local delivery', 'Used for communication across networks'],
                  ],
                },
                { type: 'heading', text: 'IPv4 (Internet Protocol Version 4)' },
                {
                  type: 'paragraph',
                  text: '**IPv4** is a Network Layer (Layer 3) protocol that provides logical addressing and routing of packets between networks.',
                },
                {
                  type: 'list',
                  title: 'Important Features',
                  items: [
                    'Address size: **32 bits (4 bytes)**',
                    'Written as four decimal octets (`0–255` each)',
                    'Total addresses: `2^32 ≈ 4.3 billion`',
                    'Data unit: **Packet** · Used by: **Routers**',
                    'Example: `192.168.1.10` (`Network Portion` + `Host Portion`, determined by Subnet Mask or CIDR prefix)',
                  ],
                },
                {
                  type: 'table',
                  title: 'IPv4 Address Classes',
                  headers: ['Class', 'First Octet Range', 'Default Mask', 'Purpose'],
                  rows: [
                    ['A', '1–126', '/8', 'Very large networks'],
                    ['B', '128–191', '/16', 'Medium networks'],
                    ['C', '192–223', '/24', 'Small networks'],
                    ['D', '224–239', '—', 'Multicast'],
                    ['E', '240–255', '—', 'Experimental'],
                  ],
                },
                {
                  type: 'paragraph',
                  text: '**Example**: `192.168.1.10 → Class C`. **Note**: `127.x.x.x` is reserved for loopback.',
                },
                { type: 'heading', text: 'Public vs Private IP' },
                {
                  type: 'list',
                  title: 'Private IP',
                  items: [
                    'Used inside local networks; not directly routable on the public Internet.',
                    'NAT allows private IP devices to access the Internet.',
                    '`10.0.0.0 – 10.255.255.255`',
                    '`172.16.0.0 – 172.31.255.255`',
                    '`192.168.0.0 – 192.168.255.255`',
                  ],
                },
                {
                  type: 'list',
                  title: 'Public IP',
                  items: [
                    'Globally routable address.',
                    'Used for communication over the Internet.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Static vs Dynamic IP',
                  headers: ['Static IP', 'Dynamic IP'],
                  rows: [
                    ['Manually configured or persistently assigned', 'Automatically assigned'],
                    ['Usually remains the same', 'May change over time'],
                    ['Useful for servers', 'Commonly used for client devices'],
                  ],
                },
                { type: 'heading', text: 'IPv6 (Internet Protocol Version 6)' },
                {
                  type: 'paragraph',
                  text: '**IPv6** is the newer version of IP designed mainly to overcome IPv4 address exhaustion by providing a much larger address space.',
                },
                {
                  type: 'table',
                  title: 'Important Features',
                  headers: ['Feature', 'IPv6'],
                  rows: [
                    ['Address size', '128 bits'],
                    ['Written as', 'Hexadecimal'],
                    ['Address groups', '8 groups (each 16 bits / 4 hex digits; 8 × 16 = 128 bits)'],
                    ['Data unit', 'Packet'],
                    ['Layer', 'Network Layer (L3)'],
                    ['Total addresses', '2^128'],
                  ],
                },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example:
2001:0db8:85a3:0000:0000:8a2e:0370:7334

Address Shortening:
1. Remove Leading Zeros: 0db8 → db8, 0000 → 0, 0370 → 370
2. Replace Consecutive Zero Groups with :: (only once per address)

Shortened:
2001:db8:85a3::8a2e:370:7334`,
                },
                {
                  type: 'list',
                  title: 'Why Was IPv6 Introduced?',
                  items: [
                    'To overcome IPv4 address exhaustion.',
                    'To provide a much larger address space.',
                    'To simplify some aspects of IP networking.',
                    '**Key Point**: IPv6 provides 128-bit addresses compared to IPv4\'s 32-bit addresses. Both IPv4 and IPv6 are still in use.',
                  ],
                },
                {
                  type: 'table',
                  title: 'IPv4 vs IPv6',
                  headers: ['Feature', 'IPv4', 'IPv6'],
                  rows: [
                    ['Address size', '32 bits', '128 bits'],
                    ['Format', 'Decimal', 'Hexadecimal'],
                    ['Address groups', '4 octets', '8 groups'],
                    ['Address space', '2^32', '2^128'],
                    ['Broadcast', 'Supported', 'Not supported'],
                    ['Main reason', 'Older, widely deployed', 'Overcomes IPv4 address exhaustion'],
                  ],
                },
              ],
            },
            {
              id: 'cn-routing-dijkstra-dv-ls',
              title: 'Routing, Shortest Path, Dijkstra, Distance Vector & Link State',
              summary:
                'Routing Table, Longest Prefix Match, Static vs Dynamic, Shortest Path (4 Examples), Dijkstra (+ Examples 1–2), Distance Vector (RIP + Examples 1–2), and Link State (OSPF + Worked Example).',
              blocks: [
                { type: 'heading', text: 'Routing & Routing Table' },
                {
                  type: 'list',
                  items: [
                    '**Routing** is the process of finding the best path for a packet from source to destination (**Layer**: Network Layer L3 · **Uses**: IP addresses).',
                    '**Routing** = Deciding the path · **Forwarding** = Sending the packet to the next hop.',
                    '**Routing Table Fields**: `Destination Network/Prefix`, `Next Hop`, `Interface`, `Metric/Cost`.',
                  ],
                },
                { type: 'heading', text: 'Longest Prefix Match' },
                {
                  type: 'paragraph',
                  text: 'A router selects the most specific matching route from its routing table. Example routes: `10.0.0.0/8`, `10.1.0.0/16`, `10.1.2.0/24`. For destination `10.1.2.50`, the router selects `10.1.2.0/24` because it has the longest matching prefix.',
                },
                { type: 'heading', text: 'Types of Routing' },
                {
                  type: 'list',
                  items: [
                    '**a. Static Routing**: Routes are manually configured by a network administrator (Simple to configure, Low overhead, Suitable for small networks, Difficult to manage in large networks).',                    '**b. Dynamic Routing**: Routers automatically learn and update routes using routing protocols (`RIP`, `OSPF`, `BGP`). Automatic route updates, Suitable for large networks, More overhead and complexity.',                  ],
                },
                { type: 'heading', text: 'Routing Algorithms — Shortest Path Routing' },
                {
                  type: 'paragraph',
                  text: '**Shortest Path Routing** selects the path with the minimum total cost to reach the destination.',
                },
                {
                  type: 'list',
                  title: 'Cost Factors & How It Works',
                  items: [
                    '**Cost Factors**: Hop Count (Number of routers), Bandwidth (Higher bandwidth = Lower cost), Delay (Lower delay = Lower cost), Reliability (More reliable links = Lower cost).',
                    '**How It Works**: 1. Collects network topology information. 2. Assigns cost to each link. 3. Uses algorithms like Dijkstra\'s Algorithm to find lowest-cost path. 4. Stores best next hop in routing table. 5. Forwards packets through selected path.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/p24_1.jpg',
                  alt: 'Shortest Path Routing Examples 1 to 4 showing equal cost tie, different link metrics, lower-cost multi-hop path, and high-cost direct link',
                  title: 'Shortest Path Routing – Examples',
                },
                { type: 'heading', text: 'Dijkstra\'s Algorithm' },
                {
                  type: 'paragraph',
                  text: '**Dijkstra\'s algorithm** finds the shortest/lowest-cost paths from one source node to all other nodes when edge costs are non-negative. It is the fundamental algorithm used by **Link-State routing**.',
                },
                {
                  type: 'list',
                  title: 'Dijkstra\'s Algorithm – Steps',
                  items: [
                    '**Initialize**: `Source = 0`; all others = `∞`.',
                    '**Select**: Choose the unvisited node with minimum distance.',
                    '**Calculate**: Check distances to its neighbors.',
                    '**Update**: Update shorter distances.',
                    '**Visit**: Mark the selected node as visited.',
                    '**Repeat**: Continue until all reachable nodes are visited.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p24_2.png',
                  alt: 'Dijkstra Algorithm Step 1-6 worked trace from source node A to B, C, D, E',
                  title: 'Dijkstra Worked Example (Source Node A)',
                },
                {
                  type: 'image',
                  src: '/images/cn/p25_1.jpg',
                  alt: 'Dijkstra Algorithm Examples 1 and 2 finding shortest path trees from source nodes A and S',
                  title: 'Dijkstra\'s Algorithm – Practice Examples',
                },
                { type: 'heading', text: 'Distance Vector Routing' },
                {
                  type: 'paragraph',
                  text: 'In **Distance Vector Routing**, each router maintains: Distance/cost to destinations and Next hop to reach each destination. Routers exchange their routing tables periodically with neighboring routers.',
                },
                {
                  type: 'list',
                  title: 'How It Works',
                  items: [
                    'Each router maintains a distance vector (routing table).',
                    'Routers exchange routing information with neighbors.',
                    'Each router calculates new route costs through its neighbors.',
                    'If a shorter path is found, it updates its routing table.',
                    'This continues until all routing tables converge (no more changes).',
                  ],
                },
                {
                  type: 'list',
                  items: [
                    '**Advantage**: Simple and easy to implement.',
                    '**Disadvantage**: Slow convergence.',
                    '**Example**: `RIP` (Routing Information Protocol).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/p25_2.jpg',
                  alt: 'Distance Vector Routing Examples 1 and 2 showing direct neighbor update and multi-hop routing table convergence',
                  title: 'Distance Vector Routing – Worked Examples',
                },
                { type: 'heading', text: 'Link State Routing' },
                {
                  type: 'paragraph',
                  text: 'In **Link State Routing**, each router builds a complete view of the network topology by exchanging information about its links. Uses **Dijkstra\'s Algorithm (SPF)** to calculate the shortest paths. **Example**: `OSPF` (Open Shortest Path First).',
                },
                {
                  type: 'list',
                  title: 'Steps in Link State Routing',
                  items: [
                    '**Discover Neighbors**: Find directly connected routers using Hello packets.',
                    '**Create LSP**: Share router ID, neighbors and link costs.',
                    '**Flood LSPs**: Distribute link-state information to all routers.',
                    '**Build Topology Database**: Store network information in the Link-State Database (LSDB).',
                    '**Run Dijkstra (SPF)**: Calculate shortest paths.',
                    '**Build Routing Table**: Store the best routes for packet forwarding.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p26_1.png',
                  alt: 'Link State Routing complete example showing Network graph, LSPs, Topology Database, Shortest Paths, and Routing Table at Router A',
                  title: 'Link State Routing Example',
                },
              ],
            },
            {
              id: 'cn-subnetting-and-ip-protocols',
              title: 'Subnetting (CIDR, Block Size, Numerical) & Network Protocols',
              summary:
                'Subnetting, CIDR prefixes, Network/Broadcast/Usable Hosts formulas, Block Size, Numerical on 192.168.10.75/26, and IP, ARP, DHCP, DNS, ICMP, NAT/PAT.',
              blocks: [
                { type: 'heading', text: 'SUBNETTING' },
                {
                  type: 'paragraph',
                  text: '**Subnetting** is the process of dividing one large IP network into smaller logical networks called **subnets**. **Why Subnetting?** Efficient use of IP addresses, Reduces network traffic, Easier network management. Example: `192.168.1.0/24` divided into `/26` → Four `/26` subnets.',
                },
                { type: 'heading', text: 'Subnet Mask & CIDR / Prefix Length' },
                {
                  type: 'list',
                  items: [
                    'A **subnet mask** determines which part of an IPv4 address represents the network and which part represents the host (Example: IP `192.168.1.10`, Mask `255.255.255.0`).',
                    '**CIDR (Classless Inter-Domain Routing)** represents a subnet mask using a prefix length, e.g., `192.168.1.10/24` (24 network bits + 8 host bits; `1 → Network portion`, `0 → Host portion`).',
                    '**Binary Example**: IP `11000000.10101000.00000001.00001010`, `/24` Mask `11111111.11111111.11111111.00000000`.',
                  ],
                },
                {
                  type: 'formula',
                  label: 'Host Bits Formula',
                  expression: 'Host Bits = 32 − Prefix Length',
                },
                {
                  type: 'table',
                  title: 'Common CIDR Prefixes',
                  headers: ['CIDR', 'Subnet Mask'],
                  rows: [
                    ['/8', '255.0.0.0'],
                    ['/16', '255.255.0.0'],
                    ['/24', '255.255.255.0'],
                    ['/25', '255.255.255.128'],
                    ['/26', '255.255.255.192'],
                    ['/27', '255.255.255.224'],
                    ['/28', '255.255.255.240'],
                    ['/29', '255.255.255.248'],
                    ['/30', '255.255.255.252'],
                  ],
                },
                { type: 'heading', text: 'Network, Broadcast & Usable Host Addresses' },
                {
                  type: 'code',
                  language: 'text',
                  code: `Example: IP = 192.168.1.70/26
/26 → 26 network bits + 6 host bits
Subnet ranges: 0–63, 64–127, 128–191, 192–255
70 belongs to range 64–127:

• Network Address (all host bits = 0)  = 192.168.1.64
• Broadcast Address (all host bits = 1) = 192.168.1.127
• First Usable Host = Network + 1      = 192.168.1.65
• Last Usable Host  = Broadcast − 1    = 192.168.1.126`,
                },
                { type: 'heading', text: 'Number of Hosts, Number of Subnets & Block Size' },
                {
                  type: 'formula',
                  label: 'Host Formulas',
                  expression: 'Total Addresses = 2^H  |  Usable Hosts = 2^H − 2',
                  explanation: 'Where H = Host Bits = 32 − Prefix Length. Example (/26): H = 32 − 26 = 6 → Total = 2^6 = 64, Usable = 64 − 2 = 62.',
                },
                {
                  type: 'table',
                  title: 'Common Usable Host Values (Note: /31 and /32 have special uses)',
                  headers: ['CIDR', 'Total Addresses', 'Usable Hosts'],
                  rows: [
                    ['/24', '256', '254'],
                    ['/25', '128', '126'],
                    ['/26', '64', '62'],
                    ['/27', '32', '30'],
                    ['/28', '16', '14'],
                    ['/29', '8', '6'],
                    ['/30', '4', '2'],
                  ],
                },
                {
                  type: 'formula',
                  label: 'Number of Subnets & Block Size',
                  expression: 'Number of Subnets = 2^(Borrowed Bits)  |  Block Size = 256 − Mask Value',
                  explanation: 'Borrowed Bits = New Prefix − Original Prefix. Example (/24 → /26): Borrowed = 26 − 24 = 2 → Subnets = 2^2 = 4 (192.168.1.0/26, .64/26, .128/26, .192/26). Block Size = 256 − 192 = 64 (boundaries: 0, 64, 128, 192, 256).',
                },
                { type: 'heading', text: 'Subnetting Numerical (IP = 192.168.10.75/26)' },
                {
                  type: 'list',
                  items: [
                    '**Step 1 – Find Subnet Mask**: `/26 = 255.255.255.192`',
                    '**Step 2 – Find Block Size**: `256 − 192 = 64`',
                    '**Step 3 – Find Subnet Range**: `0–63`, `64–127`, `128–191`, `192–255` (`75` belongs to `64–127`).',
                    '**Step 5 – Find Number of Hosts**: Host Bits = `32 − 26 = 6` → Usable Hosts = `2^6 − 2 = 62`.',
                  ],
                },
                {
                  type: 'table',
                  title: 'Step 4 – Find Addresses',
                  headers: ['Address', 'Result'],
                  rows: [
                    ['Network Address', '192.168.10.64'],
                    ['First Host', '192.168.10.65'],
                    ['Last Host', '192.168.10.126'],
                    ['Broadcast Address', '192.168.10.127'],
                  ],
                },
                { type: 'heading', text: 'Internet / Network Protocols' },
                {
                  type: 'list',
                  items: [
                    '**IP – Internet Protocol**: Used to identify devices using IP addresses and deliver packets between networks.',
                    '**ARP – Address Resolution Protocol**: Finds the MAC address using the device\'s IPv4 address on a local network (`ARP Request: Broadcast`, `ARP Reply: Usually Unicast`).',
                    '**DHCP – Dynamic Host Configuration Protocol**: Automatically provides IP address, Subnet mask, Default gateway, and DNS server (`Ports: UDP 67 Server, UDP 68 Client`).',
                    '**DNS – Domain Name System**: Converts domain names into IP addresses (`google.com → IP address`).',
                    '**ICMP – Internet Control Message Protocol**: Used to report network errors and check connectivity (`Ping → ICMP`).',
                    '**NAT & PAT**: **NAT (Network Address Translation)** translates private IP addresses into public IP addresses and vice versa; **PAT (Port Address Translation)** allows multiple devices to share one public IP using different port numbers.',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'cn-transport-application-security',
          title: '5. Transport, Application Protocols, Security & Performance',
          description:
            'TCP & UDP, 3-Way Handshake, Flow/Congestion Control, DNS, HTTP/HTTPS, Cookies & Sessions, Mail/Remote Protocols, Sockets, SNMP/RPC/RTP, Security & Performance.',
          concepts: [
            {
              id: 'cn-tcp-udp-congestion',
              title: 'TCP, Header, 3-Way Handshake, Termination, UDP, Flow & Congestion Control',
              summary:
                'TCP reliable delivery, Segment & Header format, 3-Way Handshake, 4-Step Termination, UDP Header, rwnd Flow Control & cwnd Congestion Control.',
              blocks: [
                { type: 'heading', text: 'TCP – Transmission Control Protocol' },
                {
                  type: 'paragraph',
                  text: '**TCP** is a connection-oriented and reliable Transport Layer (Layer 4) protocol that provides process-to-process communication.',
                },
                {
                  type: 'list',
                  items: [
                    '**Connection-Oriented**: A connection is established between the sender and receiver before data transfer begins (`Client → 3-Way Handshake → Server`).',
                    '**Reliable Delivery**: Ensures data reaches the receiver correctly and in the same order it was sent using Sequence Numbers, Acknowledgements (ACK), Retransmission, Error Detection, and Flow Control.',
                  ],
                },
                { type: 'heading', text: 'TCP Segment & TCP Header' },
                {
                  type: 'paragraph',
                  text: 'TCP divides application data into smaller units called **segments** (each containing a TCP header and data payload).',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p29_1.svg',
                  alt: 'TCP Segment structure: TCP Header + Data',
                  title: 'TCP Segment Structure',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p29_2.png',
                  alt: 'TCP Header 32-bit format and detailed description of every field',
                  title: 'TCP Header Format & Fields',
                },
                { type: 'heading', text: 'TCP 3-Way Handshake' },
                {
                  type: 'list',
                  title: 'Used to establish a TCP connection before data transfer:',
                  items: [
                    '**SYN (Synchronize)**: Client requests a connection and sends its initial sequence number.',
                    '**SYN-ACK**: Server accepts the request and acknowledges the client\'s SYN while sending its own sequence number.',
                    '**ACK (Acknowledgement)**: Client acknowledges the server\'s SYN. Connection is established.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p30_1.svg',
                  alt: 'TCP 3-Way Handshake diagram: Client <-> Server SYN, SYN+ACK, ACK',
                  title: 'TCP 3-Way Handshake',
                },
                { type: 'heading', text: 'TCP Connection Termination' },
                {
                  type: 'image',
                  src: '/images/cn/c_p30_2.svg',
                  alt: 'TCP 4-step termination diagram: FIN, ACK, FIN, ACK',
                  title: 'TCP 4-Step Connection Termination',
                },
                {
                  type: 'list',
                  title: 'Steps (4-step process because both directions close independently)',
                  items: [
                    '**FIN**: Client indicates that it has finished sending data.',
                    '**ACK**: Server acknowledges the client\'s FIN.',
                    '**FIN**: Server indicates that it has finished sending data.',
                    '**ACK**: Client acknowledges the server\'s FIN.',
                  ],
                },
                { type: 'heading', text: 'UDP – User Datagram Protocol' },
                {
                  type: 'list',
                  items: [
                    'Connectionless, lightweight, and fast Transport Layer (L4) protocol (Data Unit: **Datagram**).',
                    '**Features**: Connectionless (no handshake), Unreliable (no guarantee of delivery), Fast (low overhead), No Retransmission, No Flow / Congestion Control.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p30_3.svg',
                  alt: 'UDP Header (8 bytes: Source Port, Destination Port, Length, Checksum)',
                  title: 'UDP Header (8 Bytes, 4 Fields)',
                },
                { type: 'heading', text: 'Flow Control (Receive Window – rwnd)' },
                {
                  type: 'list',
                  items: [
                    'Prevents a fast sender from overwhelming a slow receiver.',
                    'TCP uses **Receive Window (rwnd)** to control how much data the receiver can accept.',
                    'Less receiver space → Smaller `rwnd` → Sender slows down.',
                    'More receiver space → Larger `rwnd` → Sender can send more data.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p31_1.svg',
                  alt: 'Flow Control: Sender sends Data up to rwnd bytes, Receiver returns ACK with updated rwnd',
                  title: 'Flow Control with rwnd',
                },
                { type: 'heading', text: 'Congestion Control (Congestion Window – cwnd)' },
                {
                  type: 'list',
                  items: [
                    'Prevents the network from becoming overloaded due to too many packets.',
                    'TCP uses **Congestion Window (cwnd)** to control how much data can be sent into the network.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p31_2.svg',
                  alt: 'Traffic up -> Router Queue up -> Delay up -> Packet Loss -> Congestion',
                  title: 'How Congestion Occurs',
                },
                {
                  type: 'list',
                  items: [
                    '**Slow Start**: Starts with a small `cwnd` and increases rapidly (`1 → 2 → 4 → 8 → 16`) until `ssthresh` or congestion is detected.',
                    '**Congestion Avoidance**: After reaching `ssthresh`, `cwnd` increases slowly and approximately linearly.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p31_3.svg',
                  alt: 'If congestion occurs: Congestion detected -> cwnd down -> Sending rate down -> Network recovers -> cwnd up',
                  title: 'Congestion Recovery Flow',
                },
              ],
            },
            {
              id: 'cn-dns-http-mail-sockets',
              title: 'DNS, HTTP/HTTPS, Cookies, Sessions, Mail/Remote & Sockets',
              summary:
                'DNS resolution & A/AAAA/CNAME/MX records, HTTP methods & status codes, HTTPS TLS, Cookies vs Sessions, SMTP/POP3/IMAP/FTP/SSH/Telnet, and Sockets.',
              blocks: [
                { type: 'heading', text: 'DNS – Domain Name System' },
                {
                  type: 'paragraph',
                  text: '**DNS** converts domain names into IP addresses (e.g., `google.com → IP address`), because humans remember names while networks communicate using IP addresses.',
                },
                {
                  type: 'list',
                  items: [
                    '**Domain Name**: Human-readable name (e.g., `www.example.com`: `www` = Subdomain, `example` = Domain name, `.com` = TLD).',
                    '**DNS Resolver**: Receives DNS queries and finds the IP address using DNS servers or cache.',
                    '**Root Server**: Directs the query to the appropriate TLD server (does not return final IP).',
                    '**TLD Server**: Handles `.com`, `.org`, `.in`, `.edu` and directs to the authoritative DNS server.',
                    '**Authoritative DNS Server**: Stores the actual DNS records of a domain.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p31_4.svg',
                  alt: 'DNS Resolution Process: Client -> DNS Resolver -> Root Server -> TLD Server -> Authoritative Server -> IP Address',
                  title: 'DNS Resolution Process',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p32_1.svg',
                  alt: 'DNS Resolution Diagram showing 8 query/referral steps',
                  title: 'DNS Resolution Diagram',
                },
                {
                  type: 'list',
                  title: 'DNS Resolution Example: google.com',
                  items: [
                    'Enter `google.com` in the browser.',
                    'DNS resolver queries the Root Server.',
                    'Root Server directs it to the `.com` TLD Server.',
                    'TLD Server directs it to Google\'s Authoritative DNS Server.',
                    'Authoritative Server returns the IP address (e.g., `142.250.72.14`).',
                    'DNS Resolver returns the IP address to the client and may cache it.',
                    'Client connects to the server using that IP address.',
                  ],
                },
                {
                  type: 'list',
                  title: 'DNS Records',
                  items: [
                    '**A Record – Address Record**: Maps a domain name to an IPv4 address (`example.com → 192.168.1.10`).',
                    '**AAAA Record**: Maps a domain name to an IPv6 address (`example.com → 2001:db8:85a3::8a2e:370:7334`).',
                    '**CNAME – Canonical Name**: Creates an alias pointing one domain name to another (`www.example.com → example.com`).',
                    '**MX – Mail Exchange**: Specifies the mail server responsible for receiving emails for a domain (`example.com → Mail Server`).',
                  ],
                },
                { type: 'heading', text: 'HTTP – Hypertext Transfer Protocol' },
                {
                  type: 'paragraph',
                  text: '**HTTP** is an Application Layer (Layer 7) protocol used for communication between clients and web servers. **How It Works**: 1. Client sends HTTP Request (`GET /users`). 2. Server processes request. 3. Server sends HTTP Response (`200 OK + Data`).',
                },
                {
                  type: 'table',
                  title: 'HTTP Methods',
                  headers: ['Method', 'Purpose', 'Example'],
                  rows: [
                    ['GET', 'Retrieve data', '`GET /users`'],
                    ['POST', 'Submit or create data', '`POST /users`'],
                    ['PUT', 'Replace or update a resource', '`PUT /users/1`'],
                    ['PATCH', 'Partially update a resource', '`PATCH /users/1`'],
                    ['DELETE', 'Delete a resource', '`DELETE /users/1`'],
                  ],
                },
                { type: 'heading', text: 'HTTPS – Hypertext Transfer Protocol Secure' },
                {
                  type: 'list',
                  items: [
                    'HTTPS is HTTP secured using **TLS (Transport Layer Security)**.',
                    'Provides: **Encryption**, **Data Integrity**, and **Server Authentication**.',
                    '**Common Port**: `443` · **Remember**: `HTTPS → Secure HTTP`.',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p32_2.svg',
                  alt: 'HTTPS TLS Handshake and Encrypted Data Transfer between Client and Server',
                  title: 'HTTPS (TLS Handshake & Encryption)',
                },
                { type: 'heading', text: 'HTTP Status Codes' },
                {
                  type: 'list',
                  items: [
                    '**2xx – Success**: Request successfully processed (`200 OK`).',
                    '**3xx – Redirection**: Follow another location or use cache (`301 Moved Permanently`).',
                    '**4xx – Client Error**: Problem on request/client side (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`).',
                    '**5xx – Server Error**: Server failed to fulfill valid request (`500 Internal Server Error`, `503 Service Unavailable`).',
                  ],
                },
                { type: 'heading', text: 'Cookies & Sessions' },
                {
                  type: 'paragraph',
                  text: '**Cookies** are small pieces of data stored in the browser (used for Login/Session ID & Tracking): Server sends cookie → Browser stores it → Browser sends it with later requests → Server recognizes user.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p33_1.svg',
                  alt: 'Cookie flow: Server Set-Cookie -> Browser stores cookie -> Browser sends cookie in later requests',
                  title: 'Cookies Example',
                },
                {
                  type: 'paragraph',
                  text: '**Sessions** represent a user\'s ongoing interaction across multiple requests; session data is maintained on the server (and a session ID is often stored in a browser cookie).',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p33_2.svg',
                  alt: 'Session flow: Login -> Session created -> Multiple requests -> Server recognizes user',
                  title: 'Sessions Example',
                },
                {
                  type: 'table',
                  title: 'Cookie vs Session',
                  headers: ['Cookie', 'Session'],
                  rows: [
                    ['Stored in browser', 'State maintained on server'],
                    ['Client-side', 'Server-side'],
                  ],
                },
                { type: 'heading', text: 'Email, File Transfer, Remote Access & Sockets' },
                {
                  type: 'paragraph',
                  text: '**SMTP – Simple Mail Transfer Protocol**: Used mainly to send and relay emails.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p34_1.svg',
                  alt: 'Sender -> SMTP -> Mail Server',
                  title: 'SMTP Example',
                },
                {
                  type: 'paragraph',
                  text: '**POP3 – Post Office Protocol Version 3**: Used to retrieve or download emails from a mail server (Remember: `POP3 → Download`).',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p34_2.svg',
                  alt: 'Mail Server -> POP3 -> Client (Downloads)',
                  title: 'POP3 Example',
                },
                {
                  type: 'paragraph',
                  text: '**IMAP – Internet Message Access Protocol**: Used to access and synchronize emails while keeping messages on the server across multiple devices.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p34_3.svg',
                  alt: 'Mail Server <-> IMAP <-> Multiple Devices',
                  title: 'IMAP Example',
                },
                {
                  type: 'paragraph',
                  text: '**FTP – File Transfer Protocol**: Transfers files between client and server (unencrypted; use **SFTP** for secure transfer).',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p34_4.svg',
                  alt: 'Client <-> Files <-> FTP Server',
                  title: 'FTP Diagram',
                },
                {
                  type: 'paragraph',
                  text: '**SSH – Secure Shell (Port 22)**: Secure encrypted remote access, command-line administration, and SFTP file transfer.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p34_5.svg',
                  alt: 'Client <-> Encrypted Connection <-> Remote Server (SSH)',
                  title: 'SSH Encrypted Connection',
                },
                {
                  type: 'paragraph',
                  text: '**Telnet (Port 23)**: Remote terminal access without encryption (**insecure**).',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p34_6.svg',
                  alt: 'Client <-> Unencrypted Connection (Insecure) <-> Remote Server (Telnet)',
                  title: 'Telnet Unencrypted Connection',
                },
                { type: 'heading', text: 'Sockets' },
                {
                  type: 'paragraph',
                  text: 'A **socket** is an endpoint for network communication, represented as `IP Address + Port + Protocol` (e.g., `192.168.1.10 : 8080 : TCP` where IP identifies the device, Port identifies the application/service, and Protocol defines communication rules).',
                },
              ],
            },
            {
              id: 'cn-snmp-rpc-rtp-security-performance',
              title: 'SNMP, RPC, RTP, Network Security & Network Performance',
              summary:
                'SNMP/RPC/RTP protocols, Authentication vs Authorization, Symmetric vs Asymmetric Encryption, Digital Signatures/Certificates, Firewall, VPN, and Performance metrics.',
              blocks: [
                { type: 'heading', text: 'OTHER PROTOCOLS — SNMP' },
                {
                  type: 'list',
                  items: [
                    '**SNMP (Simple Network Management Protocol)**: Monitors and manages network devices like routers, switches, and servers (CPU, memory, traffic, errors).',
                    '**Main Components**: `SNMP Manager` (monitors/manages), `SNMP Agent` (collects info from device), `MIB` (stores manageable device info).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p35_1.svg',
                  alt: 'SNMP Manager <-> SNMP Request / SNMP Response <-> Network Device with SNMP Agent',
                  title: 'How SNMP Works',
                },
                { type: 'heading', text: 'RPC – Remote Procedure Call' },
                {
                  type: 'paragraph',
                  text: 'Allows a program to call a function on another computer over a network without handling low-level network communication. The client calls it like a normal function, but it executes on the remote server.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p35_2.svg',
                  alt: 'RPC Working: Client calls function -> RPC Request -> Server executes -> RPC Response -> Client receives result',
                  title: 'RPC Working',
                },
                { type: 'heading', text: 'RTP – Real-time Transport Protocol' },
                {
                  type: 'list',
                  items: [
                    'Used to carry real-time audio and video over IP networks (VoIP calls, Video conferencing, Live streaming).',
                    '**Important Fields**: `Sequence Number` (packet order), `Timestamp` (sync playback), `Payload Type` (media format).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p35_3.svg',
                  alt: 'Audio/Video Source -> RTP (usually UDP) -> Network -> Receiver',
                  title: 'RTP Working',
                },
                { type: 'heading', text: 'Network Security' },
                {
                  type: 'paragraph',
                  text: '**Network security** protects data, devices, and communication from unauthorized access and attacks.',
                },
                {
                  type: 'list',
                  items: [
                    '**Authentication**: Verifies the identity of a user or device (Username/password, OTP, Fingerprint, Face recognition).',
                    '**Authorization**: Determines what an authenticated user is allowed to access or do (e.g., Can read files → Allowed; Can delete files → Not allowed).',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p35_4.svg',
                  alt: 'User -> Login -> Can read files (allowed) / Can delete files (not allowed)',
                  title: 'Authorization Example',
                },
                { type: 'heading', text: 'Encryption (Symmetric vs Asymmetric)' },
                {
                  type: 'list',
                  items: [
                    '**Encryption**: Converts Plaintext → Ciphertext (`Main Purpose: Confidentiality`). **Decryption**: Converts Ciphertext → Plaintext.',
                    '**Symmetric Encryption**: Uses the **same key** for encryption and decryption (Fast, efficient for large data; Problem: securely sharing the secret key).',
                    '**Asymmetric Encryption**: Uses a pair of mathematically related keys (`Public Key → Encrypt`, `Private Key → Decrypt`).',
                  ],
                },
                { type: 'heading', text: 'Digital Signature & Digital Certificate' },
                {
                  type: 'list',
                  items: [
                    '**Digital Signature**: Sender signs message hash with **private key**; receiver verifies with sender\'s **public key**. Provides **Authentication**, **Integrity**, and **Non-repudiation**.',
                    '**Digital Certificate**: Connects an identity/domain name with a public key, issued and signed by a trusted **CA (Certificate Authority)**. Remember: `Certificate → Identity + Public Key`.',
                  ],
                },
                { type: 'heading', text: 'Firewall & VPN' },
                {
                  type: 'paragraph',
                  text: '**Firewall**: Monitors network traffic and allows or blocks it based on predefined rules (IP address, Port number, Protocol, Connection state).',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p36_1.svg',
                  alt: 'Internet <-> Firewall <-> Internal Network',
                  title: 'Firewall',
                },
                {
                  type: 'paragraph',
                  text: '**VPN (Virtual Private Network)**: Creates a secure, encrypted tunnel over a public network.',
                },
                {
                  type: 'image',
                  src: '/images/cn/c_p36_2.svg',
                  alt: 'Your Device -> Encrypted Tunnel over Internet -> VPN Server',
                  title: 'VPN – Virtual Private Network',
                },
                { type: 'heading', text: 'Network Performance' },
                {
                  type: 'list',
                  items: [
                    '**Bandwidth**: Maximum data-carrying capacity per second (e.g., `100 Mbps`).',
                    '**Throughput**: Actual amount of data successfully delivered per second (e.g., Bandwidth `100 Mbps`, Throughput `80 Mbps`).',
                    '**Latency**: Time taken for data to travel from source to destination (ms; low latency = faster response; depends on propagation, transmission, processing, queuing delays).',
                    '**Jitter**: Variation in packet arrival time (high jitter affects voice & video calls).',
                    '**Packet Loss**: Occurs when packets fail to reach their destination (caused by congestion, faulty hardware, weak signals, transmission errors).',
                    '**Congestion**: Occurs when network traffic exceeds available capacity → higher latency, packet loss, lower throughput.',
                    '**RTT (Round Trip Time)**: Time for a message to travel from source to destination and back (`RTT = Request time + Response time`, e.g., `20 ms + 20 ms = 40 ms`).',
                  ],
                },
                {
                  type: 'table',
                  title: 'Good Network Performance',
                  headers: ['Parameter', 'Desired'],
                  rows: [
                    ['Bandwidth', 'High'],
                    ['Throughput', 'High'],
                    ['Latency', 'Low'],
                    ['RTT', 'Low'],
                    ['Packet Loss', 'Low'],
                    ['Jitter', 'Low'],
                    ['Congestion', 'Low'],
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'cloud-computing',
      title: '5. Cloud Computing',
      description:
        'IaaS/PaaS/SaaS models, virtualization & containers, serverless, auto-scaling, storage, and cloud providers.',
      tags: ['IaaS/PaaS/SaaS', 'Containers', 'Serverless'],
      concepts: [],
    },
    {
      id: 'system-design',
      title: '6. System Design',
      description:
        'Load balancing, caching, sharding, CAP theorem, message queues, CDNs, rate limiting, and high-level architectures.',
      tags: ['Scalability', 'Caching', 'CAP Theorem', 'Load Balancing'],
      concepts: [],
    },
    {
      id: 'software-engineering',
      title: '7. Software Engineering',
      description:
        'SDLC models, Agile & Scrum, requirements engineering, software testing, design patterns, and CI/CD.',
      tags: ['SDLC', 'Agile', 'Testing', 'CI/CD'],
      concepts: [],
    },
    {
      id: 'oops-concepts',
      title: '8. OOPs Concepts',
      description:
        'Classes & objects, encapsulation, abstraction, inheritance, polymorphism, SOLID principles, and design relationships.',
      tags: ['Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism'],
      concepts: [],
    },
  ],
};
