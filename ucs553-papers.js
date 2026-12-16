const questions = [
  {
    "id": "ucs553-01-math",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "1",
    "subtopic": "Addition and integer division",
    "topics": [
      "Java",
      "Addition and integer division"
    ],
    "prompt": "Print the sum of 2 and 3 and the quotient of 12 and 4. Show what happens when you divide 13 by 4 using integers and then using a double.",
    "answer": "Parentheses make addition happen before string concatenation. With two integer operands Java truncates the quotient toward zero. Cast an operand before the division to keep the fractional part.",
    "data": "public class Arithmetic {\n    public static void main(String[] args) {\n        int x = 2, y = 3;\n        System.out.println(\"Sum = \" + (x + y));\n        System.out.println(12 / 4);\n        System.out.println(13 / 4);\n        System.out.println((double) 13 / 4);\n    }\n}",
    "file": "Arithmetic.java",
    "output": "Sum = 5\n3\n3\n3.25",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l01",
        31
      ],
      [
        "ucs553-l01",
        32
      ],
      [
        "ucs553-l01",
        34
      ]
    ]
  },
  {
    "id": "ucs553-02-box",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "2",
    "subtopic": "Objects, constructors and references",
    "topics": [
      "Java",
      "Objects, constructors and references"
    ],
    "prompt": "Create a Box with dimensions 10, 20 and 15. Calculate its volume. Assign the reference to another variable and change the width through it. What does the first variable see?",
    "answer": "The constructor assigns its parameters to instance fields using this. The assignment copies the reference. Both variables refer to the same box, so changing the width to 5 halves the volume from 3000 to 1500.",
    "data": "public class Box {\n    private double width, height, depth;\n\n    Box(double width, double height, double depth) {\n        this.width = width;\n        this.height = height;\n        this.depth = depth;\n    }\n\n    double volume() {\n        return width * height * depth;\n    }\n\n    public static void main(String[] args) {\n        Box first = new Box(10, 20, 15);\n        System.out.println(first.volume());\n        Box second = first;\n        second.width = 5;\n        System.out.println(first.volume());\n    }\n}",
    "file": "Box.java",
    "output": "3000.0\n1500.0",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l02",
        15
      ],
      [
        "ucs553-l02",
        17
      ],
      [
        "ucs553-l02",
        23
      ],
      [
        "ucs553-l02",
        25
      ]
    ]
  },
  {
    "id": "ucs553-03-bank",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "3",
    "subtopic": "Transfer between bank accounts",
    "topics": [
      "Java",
      "Transfer between bank accounts"
    ],
    "prompt": "Create a BankAccount with accountNumber, balance and username. Implement transferIn(sender, amount) and transferOut(receiver, amount). Return the updated sender for an incoming transfer and the updated receiver for an outgoing one.",
    "answer": "Slide 16 has conflicting debit and credit wording. Here money moves from the sender to the receiver. The incoming method delegates to the sender so each balance changes exactly once. The two transfers preserve the combined balance of 1200. This example uses double as requested.",
    "data": "public class BankAccount {\n    private final String accountNumber;\n    private final String username;\n    private double balance;\n\n    BankAccount(String number, double balance, String username) {\n        this.accountNumber = number;\n        this.balance = balance;\n        this.username = username;\n    }\n\n    public BankAccount transferOut(BankAccount receiver, double amount) {\n        if (receiver == null || receiver == this || !Double.isFinite(amount)\n                || amount <= 0 || amount > balance) {\n            throw new IllegalArgumentException(\"Invalid transfer\");\n        }\n        balance -= amount;\n        receiver.balance += amount;\n        return receiver;\n    }\n\n    public BankAccount transferIn(BankAccount sender, double amount) {\n        sender.transferOut(this, amount);\n        return sender;\n    }\n\n    public static void main(String[] args) {\n        BankAccount a = new BankAccount(\"101\", 1000, \"Aman\");\n        BankAccount b = new BankAccount(\"102\", 200, \"Riya\");\n        b.transferIn(a, 150);\n        System.out.println(a.balance + \" / \" + b.balance);\n        b.transferOut(a, 50);\n        System.out.println(a.balance + \" / \" + b.balance);\n    }\n}",
    "file": "BankAccount.java",
    "output": "850.0 / 350.0\n900.0 / 300.0",
    "source": "Slide exercise",
    "links": [
      [
        "ucs553-l03",
        16
      ],
      [
        "ucs553-l03",
        15
      ]
    ]
  },
  {
    "id": "ucs553-03-shape",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "4",
    "subtopic": "Overload Shape constructors and area()",
    "topics": [
      "Java",
      "Overload Shape constructors and area()"
    ],
    "prompt": "Use private fields and overloaded constructors for a square, rectangle and circle. Overload area(int), area(int, int) and area(double). Check whether two objects have the same shape.",
    "answer": "The number and types of arguments select the overload at compile time. An int selects a square and a double selects a circle. Store the kind separately so two squares of different sizes still compare as the same shape.",
    "data": "public class Shape {\n    private final String kind;\n    private final double value;\n\n    Shape(int side) {\n        kind = \"square\";\n        value = area(side);\n    }\n\n    Shape(int length, int breadth) {\n        kind = \"rectangle\";\n        value = area(length, breadth);\n    }\n\n    Shape(double radius) {\n        kind = \"circle\";\n        value = area(radius);\n    }\n\n    public static double area(int side) {\n        return (double) side * side;\n    }\n\n    public static double area(int length, int breadth) {\n        return (double) length * breadth;\n    }\n\n    public static double area(double radius) {\n        return Math.PI * radius * radius;\n    }\n\n    public boolean sameShape(Shape other) {\n        return other != null && kind.equals(other.kind);\n    }\n\n    public static void main(String[] args) {\n        Shape square = new Shape(4);\n        Shape rectangle = new Shape(4, 5);\n        Shape circle = new Shape(2.0);\n        System.out.println(square.value);\n        System.out.println(rectangle.value);\n        System.out.println(circle.value);\n        System.out.println(square.sameShape(new Shape(8)));\n        System.out.println(square.sameShape(circle));\n    }\n}",
    "file": "Shape.java",
    "output": "16.0\n20.0\n12.566370614359172\ntrue\nfalse",
    "source": "Slide exercise",
    "links": [
      [
        "ucs553-l03",
        25
      ],
      [
        "ucs553-l03",
        3
      ],
      [
        "ucs553-l03",
        7
      ],
      [
        "ucs553-l03",
        24
      ]
    ]
  },
  {
    "id": "ucs553-04-manager",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "5",
    "subtopic": "Inherit and override employee details",
    "topics": [
      "Java",
      "Inherit and override employee details"
    ],
    "prompt": "Define Employee with name and salary. Derive Manager with a department. Use super in its constructor and override displayDetails() to display the inherited fields and the department.",
    "answer": "The superclass constructor initializes the inherited members. The override reads both protected fields and adds the department. A call through an Employee reference dispatches to Manager at runtime.",
    "data": "class Employee {\n    protected final String name;\n    protected final double salary;\n\n    Employee(String name, double salary) {\n        this.name = name;\n        this.salary = salary;\n    }\n\n    public void displayDetails() {\n        System.out.println(name + \" earns \" + salary);\n    }\n}\n\npublic class Manager extends Employee {\n    private final String department;\n\n    Manager(String name, double salary, String department) {\n        super(name, salary);\n        this.department = department;\n    }\n\n    @Override\n    public void displayDetails() {\n        System.out.println(name + \" earns \" + salary + \" in \" + department);\n    }\n\n    public static void main(String[] args) {\n        Employee manager = new Manager(\"Asha\", 60000, \"Sales\");\n        manager.displayDetails();\n    }\n}",
    "file": "Manager.java",
    "output": "Asha earns 60000.0 in Sales",
    "source": "Slide exercise",
    "links": [
      [
        "ucs553-l04",
        21
      ],
      [
        "ucs553-l04",
        16
      ],
      [
        "ucs553-l04",
        22
      ]
    ]
  },
  {
    "id": "ucs553-04-pay",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "6",
    "subtopic": "Abstract employees and salary calculation",
    "topics": [
      "Java",
      "Abstract employees and salary calculation"
    ],
    "prompt": "Create an abstract Employee with name, ID, a constructor, displayDetails() and abstract calculateSalary(). Implement full-time and part-time pay. Use an Employee reference to display both employees and their salaries.",
    "answer": "An abstract class can supply shared state and concrete behaviour. Each subclass supplies the missing salary formula. The second salary is 20 hours × 300 per hour = 6000.",
    "data": "abstract class Employee {\n    private final String name;\n    private final int id;\n\n    Employee(String name, int id) {\n        this.name = name;\n        this.id = id;\n    }\n\n    void displayDetails() {\n        System.out.println(id + \" \" + name);\n    }\n\n    abstract double calculateSalary();\n}\n\nclass FullTimeEmployee extends Employee {\n    private final double monthlySalary;\n\n    FullTimeEmployee(String name, int id, double salary) {\n        super(name, id);\n        monthlySalary = salary;\n    }\n\n    @Override\n    double calculateSalary() {\n        return monthlySalary;\n    }\n}\n\nclass PartTimeEmployee extends Employee {\n    private final int hoursWorked;\n    private final double hourlyRate;\n\n    PartTimeEmployee(String name, int id, int hours, double rate) {\n        super(name, id);\n        hoursWorked = hours;\n        hourlyRate = rate;\n    }\n\n    @Override\n    double calculateSalary() {\n        return hoursWorked * hourlyRate;\n    }\n}\n\npublic class Payroll {\n    public static void main(String[] args) {\n        Employee[] staff = {\n            new FullTimeEmployee(\"Asha\", 1, 50000),\n            new PartTimeEmployee(\"Dev\", 2, 20, 300)\n        };\n        for (Employee e : staff) {\n            e.displayDetails();\n            System.out.println(e.calculateSalary());\n        }\n    }\n}",
    "file": "Payroll.java",
    "output": "1 Asha\n50000.0\n2 Dev\n6000.0",
    "source": "Slide exercise",
    "links": [
      [
        "ucs553-l04",
        30
      ],
      [
        "ucs553-l04",
        26
      ],
      [
        "ucs553-l04",
        28
      ]
    ]
  },
  {
    "id": "ucs553-04-printer",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "7",
    "subtopic": "A printer with three interfaces",
    "topics": [
      "Java",
      "A printer with three interfaces"
    ],
    "prompt": "Model a SmartPrinter that implements Printable, Scannable and Faxable. Call all three operations directly and again through separate interface references to the same device.",
    "answer": "Each interface declares a separate capability. A class implementing all three must provide public methods matching those signatures. Assigning the same object to three interface variables keeps a single device while restricting the operations visible through each variable.",
    "data": "interface Printable {\n    void print(String document);\n}\n\ninterface Scannable {\n    void scan(String document);\n}\n\ninterface Faxable {\n    void fax(String document, String number);\n}\n\npublic class SmartPrinter implements Printable, Scannable, Faxable {\n    @Override\n    public void print(String document) {\n        System.out.println(\"Print \" + document);\n    }\n\n    @Override\n    public void scan(String document) {\n        System.out.println(\"Scan \" + document);\n    }\n\n    @Override\n    public void fax(String document, String number) {\n        System.out.println(\"Fax \" + document + \" to \" + number);\n    }\n\n    public static void main(String[] args) {\n        SmartPrinter device = new SmartPrinter();\n        device.print(\"Report\");\n        device.scan(\"Report\");\n        device.fax(\"Report\", \"100\");\n\n        Printable p = device;\n        Scannable s = device;\n        Faxable f = device;\n        p.print(\"Notes\");\n        s.scan(\"Notes\");\n        f.fax(\"Notes\", \"200\");\n    }\n}",
    "file": "SmartPrinter.java",
    "output": "Print Report\nScan Report\nFax Report to 100\nPrint Notes\nScan Notes\nFax Notes to 200",
    "source": "Slide exercise",
    "links": [
      [
        "ucs553-l04",
        36
      ],
      [
        "ucs553-l04",
        35
      ],
      [
        "ucs553-l04",
        37
      ]
    ]
  },
  {
    "id": "ucs553-04-usb",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "8",
    "subtopic": "Nested USBDevice interface",
    "topics": [
      "Java",
      "Nested USBDevice interface"
    ],
    "prompt": "Declare USBDevice inside Computer with a connect() method. Implement it in Keyboard and Mouse. Create each device and call its implementation.",
    "answer": "Use Computer.USBDevice as the qualified name. A nested interface is implicitly static, so creating a Computer instance is unnecessary. Both implementations expose a public connect() method.",
    "data": "class Computer {\n    interface USBDevice {\n        void connect();\n    }\n}\n\nclass Keyboard implements Computer.USBDevice {\n    @Override\n    public void connect() {\n        System.out.println(\"Keyboard connected through USB.\");\n    }\n}\n\nclass Mouse implements Computer.USBDevice {\n    @Override\n    public void connect() {\n        System.out.println(\"Mouse connected through USB.\");\n    }\n}\n\npublic class DeviceDemo {\n    public static void main(String[] args) {\n        Computer.USBDevice keyboard = new Keyboard();\n        Computer.USBDevice mouse = new Mouse();\n        keyboard.connect();\n        mouse.connect();\n    }\n}",
    "file": "DeviceDemo.java",
    "output": "Keyboard connected through USB.\nMouse connected through USB.",
    "source": "Slide exercise",
    "links": [
      [
        "ucs553-l04",
        41
      ],
      [
        "ucs553-l04",
        39
      ],
      [
        "ucs553-l04",
        40
      ]
    ]
  },
  {
    "id": "ucs553-05-naming",
    "paper": {
      "code": "UCS553",
      "name": "Unit 1"
    },
    "number": "9",
    "subtopic": "Apply Java naming conventions",
    "topics": [
      "Java",
      "Apply Java naming conventions"
    ],
    "prompt": "Write a class that checks a score against a maximum of 100. Follow the naming conventions for a class, a constant, a boolean method and a parameter.",
    "answer": "Use PascalCase for the class, UPPER_SNAKE_CASE for the constant and camelCase for the method and parameter. Both endpoints are valid. In a Maven project the file belongs under src/main/java, inside the package folder if a package is declared.",
    "data": "public class ScoreValidator {\n    private static final int MAX_MARKS = 100;\n\n    static boolean isValid(int totalMarks) {\n        return totalMarks >= 0 && totalMarks <= MAX_MARKS;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isValid(100));\n        System.out.println(isValid(101));\n    }\n}",
    "file": "ScoreValidator.java",
    "output": "true\nfalse",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l05",
        3
      ],
      [
        "ucs553-l05",
        6
      ],
      [
        "ucs553-l05",
        11
      ],
      [
        "ucs553-l05",
        20
      ]
    ]
  },
  {
    "id": "ucs553-06-null",
    "paper": {
      "code": "UCS553",
      "name": "Unit 2"
    },
    "number": "10",
    "subtopic": "Catch a NullPointerException",
    "topics": [
      "Java",
      "Catch a NullPointerException"
    ],
    "prompt": "Assign null to a String and try to call length(). Catch NullPointerException and print the error message specified on the slide.",
    "answer": "Calling an instance method requires an object. The null reference causes the call to fail before println can print a length. The matching catch block then prints the required message. In ordinary code, check for null before dereferencing when absence is expected.",
    "data": "public class NullString {\n    public static void main(String[] args) {\n        String text = null;\n        try {\n            System.out.println(text.length());\n        } catch (NullPointerException e) {\n            System.out.println(\"Error: Cannot perform an operation on a null String.\");\n        }\n    }\n}",
    "file": "NullString.java",
    "output": "Error: Cannot perform an operation on a null String.",
    "source": "Slide exercise",
    "links": [
      [
        "ucs553-l06",
        10
      ],
      [
        "ucs553-l06",
        17
      ],
      [
        "ucs553-l06",
        14
      ]
    ]
  },
  {
    "id": "ucs553-07-count",
    "paper": {
      "code": "UCS553",
      "name": "Unit 2"
    },
    "number": "11",
    "subtopic": "Count and sort words with generics",
    "topics": [
      "Java",
      "Count and sort words with generics"
    ],
    "prompt": "Count the words java, fx, java using a HashMap. Print each distinct word with its count in reverse alphabetical order.",
    "answer": "A missing key starts at zero. Adding one on each occurrence gives java a count of two and fx a count of one. Copy the keys into a list before sorting because HashMap has no guaranteed iteration order.",
    "data": "import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\n\npublic class WordCount {\n    public static void main(String[] args) {\n        Map<String, Integer> count = new HashMap<>();\n        for (String word : List.of(\"java\", \"fx\", \"java\")) {\n            count.put(word, count.getOrDefault(word, 0) + 1);\n        }\n        List<String> words = new ArrayList<>(count.keySet());\n        words.sort(Comparator.reverseOrder());\n        for (String word : words) {\n            System.out.println(word + \" \" + count.get(word));\n        }\n    }\n}",
    "file": "WordCount.java",
    "output": "java 2\nfx 1",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l07",
        70
      ],
      [
        "ucs553-l07",
        60
      ],
      [
        "ucs553-l07",
        66
      ],
      [
        "ucs553-l07",
        84
      ]
    ]
  },
  {
    "id": "ucs553-08-copy",
    "paper": {
      "code": "UCS553",
      "name": "Unit 3"
    },
    "number": "12",
    "subtopic": "Copy a file with byte streams",
    "topics": [
      "Java",
      "Copy a file with byte streams"
    ],
    "prompt": "Copy the bytes of input.txt to a new file named copy.txt. Close both streams even if an I/O operation fails. Report the number of bytes copied.",
    "answer": "Use byte streams to preserve the file contents. read() returns an int so that −1 can indicate the end of the file. The try-with-resources block closes the output and input streams in reverse order. For this run, input.txt contains the four ASCII characters Java with no newline. Use a fresh directory because the output is overwritten.",
    "data": "import java.io.FileInputStream;\nimport java.io.FileOutputStream;\nimport java.io.IOException;\n\npublic class FileCopy {\n    public static void main(String[] args) throws IOException {\n        long count = 0;\n        try (FileInputStream in = new FileInputStream(\"input.txt\");\n             FileOutputStream out = new FileOutputStream(\"copy.txt\")) {\n            int value;\n            while ((value = in.read()) != -1) {\n                out.write(value);\n                count++;\n            }\n        }\n        System.out.println(\"Bytes copied = \" + count);\n    }\n}",
    "file": "FileCopy.java",
    "output": "Bytes copied = 4",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l08",
        26
      ],
      [
        "ucs553-l08",
        28
      ],
      [
        "ucs553-l08",
        29
      ]
    ]
  },
  {
    "id": "ucs553-09-transient",
    "paper": {
      "code": "UCS553",
      "name": "Unit 3"
    },
    "number": "13",
    "subtopic": "Serialize a student with a transient field",
    "topics": [
      "Java",
      "Serialize a student with a transient field"
    ],
    "prompt": "Serialize a Student containing roll number 101, name Aman and a transient password. Read it back and predict the three field values.",
    "answer": "ObjectOutputStream stores the ordinary instance fields. The transient String is omitted and has the default value null when the object is reconstructed. This demonstration reads only the bytes it generated in memory.",
    "data": "import java.io.*;\n\npublic class Student implements Serializable {\n    private static final long serialVersionUID = 1L;\n    private int rollNo = 101;\n    private String name = \"Aman\";\n    private transient String password = \"example\";\n\n    public static void main(String[] args) throws IOException, ClassNotFoundException {\n        ByteArrayOutputStream buffer = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(buffer)) {\n            out.writeObject(new Student());\n        }\n        try (ObjectInputStream in = new ObjectInputStream(\n                new ByteArrayInputStream(buffer.toByteArray()))) {\n            Student copy = (Student) in.readObject();\n            System.out.println(copy.rollNo + \" \" + copy.name + \" \" + copy.password);\n        }\n    }\n}",
    "file": "Student.java",
    "output": "101 Aman null",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l09",
        24
      ],
      [
        "ucs553-l09",
        25
      ],
      [
        "ucs553-l09",
        21
      ]
    ]
  },
  {
    "id": "ucs553-10-logging",
    "paper": {
      "code": "UCS553",
      "name": "Unit 3"
    },
    "number": "14",
    "subtopic": "Filter log levels without duplicate output",
    "topics": [
      "Java",
      "Filter log levels without duplicate output"
    ],
    "prompt": "Configure a console logger so that only WARNING and SEVERE messages are displayed. Avoid the duplicate messages shown in the lecture.",
    "answer": "The logger accepts all three messages but the handler publishes only levels at or above WARNING. Disabling parent handlers prevents a second copy from the root logger. The custom formatter keeps each event on one line.",
    "data": "import java.util.logging.*;\n\npublic class LogDemo {\n    public static void main(String[] args) {\n        Logger log = Logger.getLogger(\"demo\");\n        log.setUseParentHandlers(false);\n        log.setLevel(Level.ALL);\n        ConsoleHandler console = new ConsoleHandler();\n        console.setLevel(Level.WARNING);\n        console.setFormatter(new Formatter() {\n            @Override\n            public String format(LogRecord record) {\n                return record.getLevel() + \" \" + record.getMessage()\n                        + System.lineSeparator();\n            }\n        });\n        log.addHandler(console);\n        log.info(\"Start\");\n        log.warning(\"Missing field\");\n        log.severe(\"Save failed\");\n    }\n}",
    "file": "LogDemo.java",
    "output": "WARNING Missing field\nSEVERE Save failed",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l10",
        20
      ],
      [
        "ucs553-l10",
        15
      ],
      [
        "ucs553-l10",
        29
      ]
    ]
  },
  {
    "id": "ucs553-11-transaction",
    "paper": {
      "code": "UCS553",
      "name": "Unit 4"
    },
    "number": "15",
    "subtopic": "Commit or roll back two JDBC updates",
    "topics": [
      "Java",
      "Commit or roll back two JDBC updates"
    ],
    "prompt": "Update Aman’s address and Rohit’s email in one JDBC transaction. Roll back both updates if either statement fails or does not match one employee.",
    "answer": "This self-contained version uses an in-memory SQLite database with the SQLite JDBC driver on the classpath. The setup creates two demonstration rows. Disabling auto-commit groups the parameterized updates. After each update, check the affected row count because a missing row need not throw an exception. Change Rohit to an unknown name to test rollback.",
    "data": "import java.sql.*;\n\npublic class TransactionDemo {\n    public static void main(String[] args) throws SQLException {\n        try (Connection db = DriverManager.getConnection(\"jdbc:sqlite::memory:\")) {\n            try (Statement setup = db.createStatement()) {\n                setup.execute(\"CREATE TABLE employee \"\n                        + \"(name TEXT PRIMARY KEY, address TEXT, email TEXT)\");\n                setup.executeUpdate(\"INSERT INTO employee VALUES \"\n                        + \"('Aman','Haryana','a@example.com'),\"\n                        + \"('Rohit','Delhi','r@example.com')\");\n            }\n            db.setAutoCommit(false);\n            try (PreparedStatement a = db.prepareStatement(\n                         \"UPDATE employee SET address = ? WHERE name = ?\");\n                 PreparedStatement b = db.prepareStatement(\n                         \"UPDATE employee SET email = ? WHERE name = ?\")) {\n                a.setString(1, \"Chandigarh\");\n                a.setString(2, \"Aman\");\n                b.setString(1, \"rohit_updated@example.com\");\n                b.setString(2, \"Rohit\");\n                if (a.executeUpdate() != 1 || b.executeUpdate() != 1) {\n                    throw new SQLException(\"Expected one employee per update\");\n                }\n                db.commit();\n                System.out.println(\"Transaction committed\");\n            } catch (SQLException ex) {\n                db.rollback();\n                System.out.println(\"Transaction rolled back\");\n            }\n            try (Statement query = db.createStatement();\n                 ResultSet rows = query.executeQuery(\n                         \"SELECT name, address, email FROM employee ORDER BY name\")) {\n                while (rows.next()) {\n                    System.out.println(rows.getString(1) + \" \"\n                            + rows.getString(2) + \" \" + rows.getString(3));\n                }\n            }\n        }\n    }\n}",
    "file": "TransactionDemo.java",
    "output": "Transaction committed\nAman Chandigarh a@example.com\nRohit Delhi rohit_updated@example.com",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l11",
        62
      ],
      [
        "ucs553-l11",
        63
      ],
      [
        "ucs553-l11",
        58
      ],
      [
        "ucs553-l11",
        61
      ]
    ]
  },
  {
    "id": "ucs553-11-dao",
    "paper": {
      "code": "UCS553",
      "name": "Unit 4"
    },
    "number": "16",
    "subtopic": "Separate student data from the DAO",
    "topics": [
      "Java",
      "Separate student data from the DAO"
    ],
    "prompt": "Model a student with an ID and name. Use a data access object to add and find a student without exposing storage details to the caller.",
    "answer": "The Student record carries the data. The DAO interface defines the operations. This in-memory implementation can later be replaced by a JDBC implementation without changing calls through StudentDao. Optional represents an absent ID explicitly. Records require Java 16 or later.",
    "data": "import java.util.HashMap;\nimport java.util.Map;\nimport java.util.Optional;\n\nrecord Student(int id, String name) {}\n\ninterface StudentDao {\n    void add(Student student);\n    Optional<Student> find(int id);\n}\n\nclass MemoryStudentDao implements StudentDao {\n    private final Map<Integer, Student> students = new HashMap<>();\n\n    public void add(Student student) {\n        students.put(student.id(), student);\n    }\n\n    public Optional<Student> find(int id) {\n        return Optional.ofNullable(students.get(id));\n    }\n}\n\npublic class DaoDemo {\n    public static void main(String[] args) {\n        StudentDao dao = new MemoryStudentDao();\n        dao.add(new Student(101, \"Aman\"));\n        System.out.println(dao.find(101).map(Student::name).orElse(\"Missing\"));\n        System.out.println(dao.find(102).map(Student::name).orElse(\"Missing\"));\n    }\n}",
    "file": "DaoDemo.java",
    "output": "Aman\nMissing",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l11",
        70
      ],
      [
        "ucs553-l11",
        72
      ],
      [
        "ucs553-l11",
        73
      ],
      [
        "ucs553-l11",
        74
      ],
      [
        "ucs553-l11",
        75
      ]
    ]
  },
  {
    "id": "ucs553-12-layout",
    "paper": {
      "code": "UCS553",
      "name": "Unit 5"
    },
    "number": "17",
    "subtopic": "Build a JavaFX form with GridPane",
    "topics": [
      "Java",
      "Build a JavaFX form with GridPane"
    ],
    "prompt": "Use a GridPane to show two labelled text fields and a Submit button. Place each label to the left of its field and align the button under the fields.",
    "answer": "Use OpenJFX with the javafx.controls module. GridPane.add takes the column before the row. The button therefore belongs at column 1, row 2. The Stage owns the Scene and the GridPane is its root. This exercise covers layout only.",
    "data": "import javafx.application.Application;\nimport javafx.scene.Scene;\nimport javafx.scene.control.*;\nimport javafx.scene.layout.GridPane;\nimport javafx.stage.Stage;\n\npublic class FormDemo extends Application {\n    @Override\n    public void start(Stage stage) {\n        GridPane grid = new GridPane();\n        grid.setHgap(10);\n        grid.setVgap(12);\n        grid.add(new Label(\"Name\"), 0, 0);\n        grid.add(new TextField(), 1, 0);\n        grid.add(new Label(\"Email\"), 0, 1);\n        grid.add(new TextField(), 1, 1);\n        grid.add(new Button(\"Submit\"), 1, 2);\n\n        stage.setTitle(\"Student details\");\n        stage.setScene(new Scene(grid, 360, 170));\n        stage.show();\n    }\n\n    public static void main(String[] args) {\n        launch(args);\n    }\n}",
    "file": "FormDemo.java",
    "output": "Student details\nName     [              ]\nEmail    [              ]\n         [ Submit ]",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l12",
        46
      ],
      [
        "ucs553-l12",
        47
      ],
      [
        "ucs553-l12",
        49
      ],
      [
        "ucs553-l12",
        18
      ]
    ]
  },
  {
    "id": "ucs553-13-form",
    "paper": {
      "code": "UCS553",
      "name": "Unit 5"
    },
    "number": "18",
    "subtopic": "Validate a JavaFX registration form",
    "topics": [
      "Java",
      "Validate a JavaFX registration form"
    ],
    "prompt": "Collect a student’s name, age and email. On Register, check for a nonblank name, a whole-number age from 18 through 60 and a valid email format. Display the first error or a success message.",
    "answer": "Use OpenJFX with javafx.controls. The action handler runs when Register is clicked. Early returns stop invalid input from reaching the success branch. The regular expression is a simple format check, not proof that an address exists. The separate validate method can be tested independently of the window.",
    "data": "import javafx.application.Application;\nimport javafx.scene.Scene;\nimport javafx.scene.control.*;\nimport javafx.scene.layout.GridPane;\nimport javafx.stage.Stage;\n\npublic class Registration extends Application {\n    static String validate(String name, String ageText, String email) {\n        if (name.isBlank()) return \"Name is required\";\n        int age;\n        try {\n            age = Integer.parseInt(ageText.trim());\n        } catch (NumberFormatException ex) {\n            return \"Age must be numeric\";\n        }\n        if (age < 18 || age > 60) return \"Enter age between 18 and 60\";\n        if (!email.trim().matches(\"[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,}\")) {\n            return \"Invalid email address\";\n        }\n        return \"Registration successful\";\n    }\n\n    @Override\n    public void start(Stage stage) {\n        TextField name = new TextField();\n        TextField age = new TextField();\n        TextField email = new TextField();\n        Button register = new Button(\"Register\");\n        Label result = new Label();\n        register.setOnAction(event -> result.setText(\n                validate(name.getText(), age.getText(), email.getText())));\n\n        GridPane grid = new GridPane();\n        grid.setHgap(12);\n        grid.setVgap(10);\n        grid.addRow(0, new Label(\"Name\"), name);\n        grid.addRow(1, new Label(\"Age\"), age);\n        grid.addRow(2, new Label(\"Email\"), email);\n        grid.add(register, 1, 3);\n        grid.add(result, 1, 4);\n        stage.setScene(new Scene(grid, 420, 240));\n        stage.show();\n    }\n\n    public static void main(String[] args) {\n        launch(args);\n    }\n}",
    "file": "Registration.java",
    "output": "Blank name → Name is required\nAge abc → Age must be numeric\nAge 17 → Enter age between 18 and 60\nEmail abc → Invalid email address\nAman, 18, aman@example.com → Registration successful",
    "source": "Adapted example",
    "links": [
      [
        "ucs553-l13",
        26
      ],
      [
        "ucs553-l13",
        27
      ],
      [
        "ucs553-l13",
        28
      ],
      [
        "ucs553-l13",
        25
      ]
    ]
  }
];
