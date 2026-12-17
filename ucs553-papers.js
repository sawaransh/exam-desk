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
  },
  {
    "id": "ucs553-mst-sep26-1",
    "paper": {
      "code": "UCS553",
      "name": "MST · Sep 2026",
      "key": "mst-sep26"
    },
    "number": "1",
    "page": 1,
    "subtopic": "Exceptions, JVM, JRE and Maven",
    "topics": [
      "Exceptions",
      "Java platform",
      "Maven"
    ],
    "source": "5 marks · CO1, CO2 · L2, L3",
    "prompt": "(a) Write two differences between checked and unchecked exceptions. (1 mark)\n(b) Explain the difference between JVM and JRE. (2 marks)\n(c) Why is a .class file generally considered platform-independent while the JVM implementation is platform-dependent? (1 mark)\n(d) Discuss the purpose of Maven’s dependency management feature. (1 mark)",
    "given": "",
    "answer": "(a) Checked exceptions such as IOException must be caught or declared with throws. Unchecked exceptions such as IllegalArgumentException have no such compile-time requirement. In the hierarchy, RuntimeException and Error and their subclasses are unchecked. Other Throwable subclasses are checked. Both kinds can occur at runtime.\n\n(b) The Java Virtual Machine loads and verifies bytecode, executes it through interpretation or JIT compilation, and manages memory and garbage collection. The Java Runtime Environment supplies the JVM together with the standard class libraries and supporting runtime files. For example, the VM executes a call to ArrayList.add while the runtime supplies the ArrayList implementation.\n\n(c) javac emits bytecode for a common virtual instruction set. Any compatible JVM can execute the same class file. The JVM implementation uses native instructions and operating system services specific to the target CPU and OS.\n\n(d) Maven resolves declared libraries and their transitive dependencies from repositories. A dependencyManagement section centralizes versions across modules so builds use consistent releases. A managed entry alone does not add the library to a module’s classpath.",
    "file": "",
    "data": "",
    "output": "",
    "links": [
      [
        "ucs553-l06",
        3
      ],
      [
        "ucs553-l01",
        4
      ],
      [
        "ucs553-l01",
        6
      ],
      [
        "ucs553-l05",
        22
      ]
    ]
  },
  {
    "id": "ucs553-mst-sep26-2",
    "paper": {
      "code": "UCS553",
      "name": "MST · Sep 2026",
      "key": "mst-sep26"
    },
    "number": "2",
    "page": 1,
    "subtopic": "Hospital billing and dynamic dispatch",
    "topics": [
      "Abstract classes",
      "Interfaces",
      "Polymorphism"
    ],
    "source": "5 marks · CO1, CO2 · L6",
    "prompt": "A hospital application processes services with a service ID, name and cost. A consultation stores hours and the hourly rate. A diagnostic service stores the test name and charge. Consultations receive a 10% discount and diagnostics receive 15%. Calculate their totals differently and provide a common display method.\n\n(a) Design the Java program using abstract classes, inheritance and interfaces. (3.5 marks)\n(b) Create objects of different classes in main and demonstrate dynamic method dispatch. (1.5 marks)",
    "given": "",
    "answer": "(a) Billable specifies the calculation contract. Service stores the common fields and implements display once. Its two concrete subclasses supply the calculation. For two hours at 500, the gross charge is 2 × 500 = 1,000 and the net is 1,000 × 0.90 = 900. A test costing 800 gives 800 × 0.85 = 680.\n\n(b) Each array element has declared type Service. When display calls total(), Java selects the implementation for the actual Consultation or Diagnostic object at runtime. No type test or cast is needed.",
    "file": "Hospital.java",
    "data": "interface Billable {\n    double total();\n}\n\nabstract class Service implements Billable {\n    private final int id;\n    private final String name;\n    protected final double cost;\n\n    Service(int id, String name, double cost) {\n        this.id = id;\n        this.name = name;\n        this.cost = cost;\n    }\n\n    void display() {\n        System.out.printf(java.util.Locale.ROOT,\n            \"%d %s | gross %.2f | net %.2f%n\", id, name, cost, total());\n    }\n}\n\nclass Consultation extends Service {\n    final double hours, rate;\n    Consultation(int id, double hours, double rate) {\n        super(id, \"Consultation\", hours * rate);\n        this.hours = hours;\n        this.rate = rate;\n    }\n    public double total() { return cost * 0.90; }\n}\n\nclass Diagnostic extends Service {\n    final String testName;\n    final double charge;\n    Diagnostic(int id, String testName, double charge) {\n        super(id, \"Diagnostic \" + testName, charge);\n        this.testName = testName;\n        this.charge = charge;\n    }\n    public double total() { return charge * 0.85; }\n}\n\npublic class Hospital {\n    public static void main(String[] args) {\n        Service[] services = {\n            new Consultation(1, 2, 500), new Diagnostic(2, \"CBC\", 800)\n        };\n        for (Service s : services) s.display();\n    }\n}",
    "output": "1 Consultation | gross 1000.00 | net 900.00\n2 Diagnostic CBC | gross 800.00 | net 680.00",
    "links": [
      [
        "ucs553-l04",
        14
      ],
      [
        "ucs553-l04",
        22
      ],
      [
        "ucs553-l04",
        26
      ],
      [
        "ucs553-l04",
        31
      ]
    ]
  },
  {
    "id": "ucs553-mst-sep26-3",
    "paper": {
      "code": "UCS553",
      "name": "MST · Sep 2026",
      "key": "mst-sep26"
    },
    "number": "3",
    "page": 1,
    "subtopic": "Bank transfer and custom exceptions",
    "topics": [
      "Exception handling",
      "finally"
    ],
    "source": "5 marks · CO2 · L3",
    "prompt": "Consider the banking method below.\n\n(a) Define a suitable checked or unchecked InsufficientBalanceException and explain your choice. (1.5 marks)\n(b) Write a complete main method invoking transfer and handling IllegalArgumentException and InsufficientBalanceException separately. (2.5 marks)\n(c) Use finally to print “Transfer session over” regardless of whether an exception occurs. (1 mark)",
    "given": "static void transfer(double balance, double amount) {\n    if (amount <= 0)\n        throw new IllegalArgumentException(\"Invalid amount\");\n    if (amount > balance)\n        throw new InsufficientBalanceException(\"Insufficient balance\");\n    balance = balance - amount;\n    System.out.println(\"Remaining balance: \" + balance);\n}",
    "answer": "(a) Insufficient funds are a recoverable business condition. A checked exception forces the caller to decide how to handle it. Extend Exception, pass the message to super and add throws InsufficientBalanceException to transfer. An invalid argument remains unchecked.\n\n(b) With balance 1,000, an amount of 0 fails the first check. An amount of 1,250 fails the second. For 250 the method prints 1,000 − 250 = 750. Each call receives a copy of the balance.\n\n(c) Put finally inside the loop so the closing message appears once per attempt, including the successful one.",
    "file": "Bank.java",
    "data": "class InsufficientBalanceException extends Exception {\n    InsufficientBalanceException(String message) { super(message); }\n}\n\npublic class Bank {\n    static void transfer(double balance, double amount)\n            throws InsufficientBalanceException {\n        if (amount <= 0)\n            throw new IllegalArgumentException(\"Invalid amount\");\n        if (amount > balance)\n            throw new InsufficientBalanceException(\"Insufficient balance\");\n        balance -= amount;\n        System.out.println(\"Remaining balance: \" + balance);\n    }\n\n    public static void main(String[] args) {\n        for (double amount : new double[]{0, 1250, 250}) {\n            try {\n                transfer(1000, amount);\n            } catch (IllegalArgumentException e) {\n                System.out.println(e.getMessage());\n            } catch (InsufficientBalanceException e) {\n                System.out.println(e.getMessage());\n            } finally {\n                System.out.println(\"Transfer session over\");\n            }\n        }\n    }\n}",
    "output": "Invalid amount\nTransfer session over\nInsufficient balance\nTransfer session over\nRemaining balance: 750.0\nTransfer session over",
    "links": [
      [
        "ucs553-l06",
        18
      ],
      [
        "ucs553-l06",
        19
      ],
      [
        "ucs553-l06",
        25
      ],
      [
        "ucs553-l06",
        29
      ]
    ]
  },
  {
    "id": "ucs553-mst-sep26-4",
    "paper": {
      "code": "UCS553",
      "name": "MST · Sep 2026",
      "key": "mst-sep26"
    },
    "number": "4",
    "page": 2,
    "subtopic": "Raw lists and a generic container",
    "topics": [
      "Generics",
      "ArrayList"
    ],
    "source": "5 marks · CO2 · L4",
    "prompt": "(a) Discuss the output of the given program and justify your answer. (2 marks)\n\n(b) Implement DataContainer<T> to store a collection of values of type T. Provide methods to add a value, display all values, return the count and return the first value. (3 marks)",
    "given": "import java.util.*;\npublic class Test {\n    public static void main(String[] args) {\n        List<String> ls = new ArrayList<>();\n        List raw = ls;\n        raw.add(42);\n        String s = ls.get(0);\n        System.out.println(s);\n    }\n}",
    "answer": "(a) The program compiles with an unchecked call warning. raw and ls point to the same list. The raw reference bypasses the generic check and 42 is boxed as an Integer. Reading ls.get(0) into a String causes an implicit cast to String. It throws ClassCastException before println runs, so nothing is printed to standard output.\n\n(b) A private List<T> keeps insertions and retrievals type safe. size() returns the count. Check for an empty list before fetching index 0. The output below belongs to the container demonstration.",
    "file": "DataContainer.java",
    "data": "import java.util.*;\n\npublic class DataContainer<T> {\n    private final List<T> values = new ArrayList<>();\n\n    void add(T value) { values.add(value); }\n    void display() {\n        for (T value : values) System.out.println(value);\n    }\n    int count() { return values.size(); }\n    T first() {\n        if (values.isEmpty()) throw new NoSuchElementException(\"Empty\");\n        return values.get(0);\n    }\n\n    public static void main(String[] args) {\n        DataContainer<String> c = new DataContainer<>();\n        c.add(\"Java\");\n        c.add(\"JDBC\");\n        c.display();\n        System.out.println(c.count());\n        System.out.println(c.first());\n    }\n}",
    "output": "Java\nJDBC\n2\nJava",
    "links": [
      [
        "ucs553-l07",
        91
      ],
      [
        "ucs553-l07",
        94
      ],
      [
        "ucs553-l07",
        100
      ],
      [
        "ucs553-l07",
        109
      ]
    ]
  },
  {
    "id": "ucs553-mst-sep26-5",
    "paper": {
      "code": "UCS553",
      "name": "MST · Sep 2026",
      "key": "mst-sep26"
    },
    "number": "5",
    "page": 2,
    "subtopic": "Unique rolls, CGPA ordering and removal",
    "topics": [
      "HashMap",
      "Comparator",
      "Iterator"
    ],
    "source": "5 marks · CO2 · L3, L4",
    "prompt": "Each student has a roll number, name, department and CGPA. Keep roll numbers unique and support different display orders.\n\n(a) Store the students using an appropriate generic collection, preventing duplicate rolls. (2 marks)\n(b) Write two Comparator<Student> implementations or equivalent lambdas to sort by decreasing CGPA. (1.5 marks)\n(c) Traverse with an Iterator and remove students with CGPA below 5.0 without causing ConcurrentModificationException. (1.5 marks)",
    "given": "",
    "answer": "(a) Key a HashMap by roll number. putIfAbsent preserves the first student if the same roll is entered twice. A list copied from the values can be sorted without changing the lookup table.\n\n(b) Double.compare(b.cgpa, a.cgpa) reverses the numeric comparison. The second comparator reverses only the CGPA comparison, then breaks ties by ascending roll. Both place higher scores first.\n\n(c) Call next once and then remove through that same iterator on the map’s live values view. This removes the underlying entry safely. Exactly 5.0 stays. Rebuild the display list after removal so a stale copy cannot show deleted students.",
    "file": "Roster.java",
    "data": "import java.util.*;\n\nclass Student {\n    final int roll;\n    final String name, dept;\n    final double cgpa;\n    Student(int roll, String name, String dept, double cgpa) {\n        this.roll = roll;\n        this.name = name;\n        this.dept = dept;\n        this.cgpa = cgpa;\n    }\n}\n\npublic class Roster {\n    public static void main(String[] args) {\n        Map<Integer, Student> students = new HashMap<>();\n        for (Student s : new Student[]{\n            new Student(1, \"Asha\", \"CSE\", 8.8),\n            new Student(2, \"Dev\", \"ECE\", 4.9),\n            new Student(1, \"Duplicate\", \"CSE\", 9.6),\n            new Student(3, \"Riya\", \"ECE\", 5.0)\n        }) students.putIfAbsent(s.roll, s);\n\n        Comparator<Student> byScore =\n            (a, b) -> Double.compare(b.cgpa, a.cgpa);\n        Comparator<Student> byScoreThenRoll = Comparator\n            .comparingDouble((Student s) -> s.cgpa).reversed()\n            .thenComparingInt(s -> s.roll);\n\n        List<Student> order = new ArrayList<>(students.values());\n        order.sort(byScore);\n        for (Student s : order) System.out.println(s.name + \" \" + s.cgpa);\n\n        Iterator<Student> it = students.values().iterator();\n        while (it.hasNext()) {\n            if (it.next().cgpa < 5.0) it.remove();\n        }\n        order = new ArrayList<>(students.values());\n        order.sort(byScoreThenRoll);\n        for (Student s : order) System.out.println(\"Kept \" + s.name);\n    }\n}",
    "output": "Asha 8.8\nRiya 5.0\nDev 4.9\nKept Asha\nKept Riya",
    "links": [
      [
        "ucs553-l07",
        59
      ],
      [
        "ucs553-l07",
        78
      ],
      [
        "ucs553-l07",
        82
      ],
      [
        "ucs553-l07",
        85
      ]
    ]
  },
  {
    "id": "ucs553-mst-sep26-6",
    "paper": {
      "code": "UCS553",
      "name": "MST · Sep 2026",
      "key": "mst-sep26"
    },
    "number": "6",
    "page": 2,
    "subtopic": "Debugging checked exceptions and overloads",
    "topics": [
      "Checked exceptions",
      "Overloading",
      "Inheritance"
    ],
    "source": "5 marks · CO1, CO2 · L4",
    "prompt": "(a) Identify the error, if any, and correct the marks validation program. (2.5 marks)\n(b) Identify the compile-time error, if any, and correct the salary program. (2.5 marks)",
    "given": "// (a)\nclass InvalidMarksException extends Exception {\n    InvalidMarksException(String msg) { super(msg); }\n}\nclass Student {\n    static void checkMarks(int marks) {\n        if (marks < 0 || marks > 100) {\n            throw new InvalidMarksException(\"Invalid Marks\");\n        }\n        System.out.println(\"Valid Marks\");\n    }\n    public static void main(String[] args) {\n        try { checkMarks(120); }\n        catch (Exception e) { System.out.println(e.getMessage()); }\n    }\n}\n\n// (b)\nclass Employee {\n    void calculateSalary() { System.out.println(\"Employee Salary\"); }\n}\nclass Manager extends Employee {\n    void calculateSalary(int bonus) {\n        System.out.println(\"Manager Salary + Bonus: \" + bonus);\n    }\n}\nclass Test {\n    public static void main(String[] args) {\n        Employee e = new Manager();\n        e.calculateSalary(5000);\n    }\n}",
    "answer": "(a) InvalidMarksException extends Exception and is checked. checkMarks throws it without catching or declaring it. The caller’s catch does not discharge the method’s own obligation. Add throws InvalidMarksException to the declaration. Now 120 exceeds 100, so the catch prints Invalid Marks. The valid branch is skipped.\n\n(b) Employee declares only calculateSalary(). Manager adds an overload with an int parameter. Overload resolution uses the declared reference type Employee, which has no applicable one-argument method. Runtime dispatch occurs only after a signature has been selected. Declare the reference as Manager. Alternatively, declare the int version in Employee and override it in Manager. The final driver below runs the two corrections in order.",
    "file": "Corrections.java",
    "data": "class InvalidMarksException extends Exception {\n    InvalidMarksException(String msg) { super(msg); }\n}\nclass Student {\n    static void checkMarks(int marks) throws InvalidMarksException {\n        if (marks < 0 || marks > 100) {\n            throw new InvalidMarksException(\"Invalid Marks\");\n        }\n        System.out.println(\"Valid Marks\");\n    }\n    public static void main(String[] args) {\n        try { checkMarks(120); }\n        catch (Exception e) { System.out.println(e.getMessage()); }\n    }\n}\n\nclass Employee {\n    void calculateSalary() { System.out.println(\"Employee Salary\"); }\n}\nclass Manager extends Employee {\n    void calculateSalary(int bonus) {\n        System.out.println(\"Manager Salary + Bonus: \" + bonus);\n    }\n}\nclass Test {\n    public static void main(String[] args) {\n        Manager e = new Manager();\n        e.calculateSalary(5000);\n    }\n}\n\npublic class Corrections {\n    public static void main(String[] args) {\n        Student.main(args);\n        Test.main(args);\n    }\n}",
    "output": "Invalid Marks\nManager Salary + Bonus: 5000",
    "links": [
      [
        "ucs553-l06",
        25
      ],
      [
        "ucs553-l06",
        29
      ],
      [
        "ucs553-l03",
        2
      ],
      [
        "ucs553-l04",
        14
      ],
      [
        "ucs553-l04",
        22
      ]
    ]
  },
  {
    "id": "ucs553-mock-1",
    "paper": {
      "code": "UCS553",
      "name": "Mock · Full course",
      "key": "mock"
    },
    "number": "1",
    "page": 1,
    "subtopic": "Project layout, classpath and Gradle",
    "topics": [
      "Packages",
      "JDK",
      "Access control",
      "Gradle"
    ],
    "source": "5 marks · CO1 · L2, L3",
    "prompt": "(a) Which JDK tool compiles a source file? Give one reason to use packages. (1 mark)\n(b) A class named Main belongs to package edu.lab. Give its source path under src, the command to compile it into out and the command to run it using a classpath. (2 marks)\n(c) Distinguish a private instance field from a public static field. (1 mark)\n(d) Give the conventional Java name for a class called book record and state the purpose of the Gradle build task. (1 mark)",
    "given": "",
    "answer": "(a) javac compiles source into JVM bytecode. A package gives related classes a namespace so two libraries can use the same simple class name without conflict.\n\n(b) Save the program below at src/edu/lab/Main.java. From the project root run\njavac -d out src/edu/lab/Main.java\njava -cp out edu.lab.Main\nThe first command creates out/edu/lab/Main.class. The classpath points to the root above edu, and the launcher takes the fully qualified class name.\n\n(c) A private instance field belongs to each object and direct access is restricted to the declaring class and its enclosing nest. A public static field belongs to the class and is shared by its instances. Callers that can access the class can use ClassName.field. Visibility and ownership are independent.\n\n(d) Use BookRecord in UpperCamelCase. With Gradle’s Java plugin, build depends on check and assemble, which run verification including tests and package the compiled classes into a JAR.",
    "file": "Main.java",
    "data": "package edu.lab;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Ready\");\n    }\n}",
    "output": "Ready",
    "links": [
      [
        "ucs553-l01",
        3
      ],
      [
        "ucs553-l02",
        5
      ],
      [
        "ucs553-l02",
        11
      ],
      [
        "ucs553-l03",
        24
      ],
      [
        "ucs553-l03",
        26
      ],
      [
        "ucs553-l05",
        3
      ],
      [
        "ucs553-l05",
        29
      ]
    ]
  },
  {
    "id": "ucs553-mock-2",
    "paper": {
      "code": "UCS553",
      "name": "Mock · Full course",
      "key": "mock"
    },
    "number": "2",
    "page": 1,
    "subtopic": "Lab queue and appointment times",
    "topics": [
      "LinkedList",
      "HashSet",
      "Optional",
      "LocalDate",
      "LocalTime"
    ],
    "source": "5 marks · CO2 · L6",
    "prompt": "A laboratory accepts registrations in arrival order. A roll number may register only once each day, even after being served. A missing roll number must be rejected. The lab opens at 09:00 on 24 September 2026. Each appointment lasts 15 minutes and at most four students can be served in the first hour.\n\n(a) Design a Java class for one day using LinkedList and HashSet. Use Objects for the null check, Optional for an empty queue and Math to calculate how many of the waiting students fit in the first hour. (3.5 marks)\n\n(b) Use LocalDate and LocalTime to display the first-hour schedule for arrivals 17, 21, 17, 32. Show the next request after the queue empties. (1.5 marks)",
    "given": "",
    "answer": "(a) Keep a separate set for all rolls accepted today. HashSet.add returns false on the second 17, so only 17, 21 and 32 enter the FIFO queue. Removing from the queue leaves the set unchanged. Objects.requireNonNull rejects a missing roll. poll returns null when empty, which Optional.ofNullable represents as Optional.empty.\n\n(b) At opening, min(4, 3) = 3. For zero-based position i, the slot starts at 09:00 plus 15i minutes. The three start times are 09:00, 09:15 and 09:30. LocalTime is immutable, so use the result of plusMinutes. Create a fresh queue and set for each date.",
    "file": "LabDay.java",
    "data": "import java.time.*;\nimport java.util.*;\n\npublic class LabDay {\n    private final LinkedList<Integer> waiting = new LinkedList<>();\n    private final Set<Integer> registered = new HashSet<>();\n\n    void register(Integer roll) {\n        Objects.requireNonNull(roll, \"Missing roll\");\n        if (registered.add(roll)) waiting.offer(roll);\n    }\n\n    Optional<Integer> next() {\n        return Optional.ofNullable(waiting.poll());\n    }\n\n    int firstHour() { return Math.min(4, waiting.size()); }\n\n    public static void main(String[] args) {\n        LabDay lab = new LabDay();\n        for (int roll : new int[]{17, 21, 17, 32}) lab.register(roll);\n        LocalDate date = LocalDate.of(2026, 9, 24);\n        LocalTime open = LocalTime.of(9, 0);\n        int slots = lab.firstHour();\n        for (int i = 0; i < slots; i++) {\n            System.out.println(date + \" \" + open.plusMinutes(15L * i)\n                + \" \" + lab.next().get());\n        }\n        System.out.println(lab.next());\n    }\n}",
    "output": "2026-09-24 09:00 17\n2026-09-24 09:15 21\n2026-09-24 09:30 32\nOptional.empty",
    "links": [
      [
        "ucs553-l07",
        37
      ],
      [
        "ucs553-l07",
        46
      ],
      [
        "ucs553-l07",
        124
      ],
      [
        "ucs553-l07",
        134
      ],
      [
        "ucs553-l07",
        148
      ],
      [
        "ucs553-l07",
        158
      ],
      [
        "ucs553-l07",
        160
      ]
    ]
  },
  {
    "id": "ucs553-mock-3",
    "paper": {
      "code": "UCS553",
      "name": "Mock · Full course",
      "key": "mock"
    },
    "number": "3",
    "page": 1,
    "subtopic": "Ticket archive, text files and logging",
    "topics": [
      "File handling",
      "Serialization",
      "Logging"
    ],
    "source": "5 marks · CO3 · L3",
    "prompt": "A parking application stores a ticket number, owner and temporary access code. The code must never be saved. Consider the given configuration fragment. Assume app.properties contains archive=ticket.bin.\n\n(a) Explain why the configuration and the ticket archive need different streams. What path is used if the key is absent? (1 mark)\n\n(b) Define Ticket and write Java code to save and read the ticket using object streams. State the values of all three fields after restoration. (3 marks)\n\n(c) Write the restored owner to owner.txt and log a failed read or write with its cause using java.util.logging. (1 mark)",
    "given": "Properties cfg = new Properties();\ntry (Reader in = Files.newBufferedReader(Paths.get(\"app.properties\"))) {\n    cfg.load(in);\n}\nString path = cfg.getProperty(\"archive\", \"ticket.bin\");\nTicket ticket = new Ticket(42, \"Riya\", \"A7\");",
    "answer": "(a) Properties are text, so a Reader decodes bytes to characters. Serialized objects have a binary representation that needs byte streams. A missing archive key gives ticket.bin. A missing file instead causes an IOException.\n\n(b) Implement Serializable and mark the temporary code transient. Close the output stream before reading. readObject returns Object, so cast it to Ticket. The restored fields are 42, Riya and null. A transient reference takes its default value during ordinary deserialization.\n\n(c) Write the owner through a character writer. Try-with-resources closes the streams even on failure. Pass the exception to Logger.log so the log contains the cause. To run, put archive=ticket.bin on one line in app.properties in the working directory. Read only the trusted file created here.",
    "file": "Archive.java",
    "data": "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\nimport java.util.logging.*;\n\nclass Ticket implements Serializable {\n    private static final long serialVersionUID = 1L;\n    int number;\n    String owner;\n    transient String code;\n\n    Ticket(int number, String owner, String code) {\n        this.number = number;\n        this.owner = owner;\n        this.code = code;\n    }\n}\n\npublic class Archive {\n    public static void main(String[] args) {\n        try {\n            Properties cfg = new Properties();\n            try (Reader in = Files.newBufferedReader(Paths.get(\"app.properties\"))) {\n                cfg.load(in);\n            }\n            String path = cfg.getProperty(\"archive\", \"ticket.bin\");\n            Ticket ticket = new Ticket(42, \"Riya\", \"A7\");\n            try (ObjectOutputStream out =\n                     new ObjectOutputStream(new FileOutputStream(path))) {\n                out.writeObject(ticket);\n            }\n            Ticket copy;\n            try (ObjectInputStream in =\n                     new ObjectInputStream(new FileInputStream(path))) {\n                copy = (Ticket) in.readObject();\n            }\n            System.out.println(copy.number + \" \" + copy.owner + \" \" + copy.code);\n            try (Writer out = Files.newBufferedWriter(Paths.get(\"owner.txt\"))) {\n                out.write(copy.owner);\n            }\n        } catch (IOException | ClassNotFoundException ex) {\n            Logger.getLogger(\"parking\").log(Level.SEVERE, \"Archive failed\", ex);\n        }\n    }\n}",
    "output": "42 Riya null\nowner.txt contains Riya",
    "links": [
      [
        "ucs553-l08",
        5
      ],
      [
        "ucs553-l08",
        27
      ],
      [
        "ucs553-l08",
        44
      ],
      [
        "ucs553-l09",
        13
      ],
      [
        "ucs553-l09",
        17
      ],
      [
        "ucs553-l09",
        23
      ],
      [
        "ucs553-l10",
        12
      ]
    ]
  },
  {
    "id": "ucs553-mock-4",
    "paper": {
      "code": "UCS553",
      "name": "Mock · Full course",
      "key": "mock"
    },
    "number": "4",
    "page": 2,
    "subtopic": "Stock records with a JDBC DAO",
    "topics": [
      "JDBC",
      "DAO",
      "CRUD"
    ],
    "source": "5 marks · CO4 · L3, L4",
    "prompt": "A store uses SQLite with the table Stock(id INTEGER PRIMARY KEY, qty INTEGER NOT NULL). A clerk inserts item 7 with quantity 12, replaces the quantity with 9, reads it and finally deletes the item.\n\n(a) Trace the request from the Java application to SQLite. Explain the role of a DAO and give a JDBC connection statement. (2 marks)\n\n(b) Write parameterized DAO methods for the four operations. Use ResultSet to distinguish a missing row from zero stock. Give the result of reading item 7 before and after deletion. (3 marks)",
    "given": "",
    "answer": "(a) The UI calls the DAO, which isolates SQL from the user interface. DriverManager selects the SQLite JDBC driver for the connection URL. The driver passes SQL to SQLite and returns update counts or rows through JDBC. For a file database use DriverManager.getConnection(\"jdbc:sqlite:store.db\"). The demonstration uses an in-memory database and needs the SQLite JDBC driver on the classpath.\n\n(b) Bind values starting at index 1. executeUpdate returns the affected row count. executeQuery returns a cursor initially before its first row. If next succeeds and qty is 0, the item exists with zero stock. If it fails, there is no row. The trace is insert 12 → update to 9 → read 9 → delete → absent. The caller owns the connection and each method closes its statements and results.",
    "file": "StockDao.java",
    "data": "import java.sql.*;\nimport java.util.OptionalInt;\n\npublic class StockDao {\n    private final Connection db;\n    StockDao(Connection db) { this.db = db; }\n\n    int insert(int id, int qty) throws SQLException {\n        try (PreparedStatement p = db.prepareStatement(\n                \"INSERT INTO Stock(id, qty) VALUES (?, ?)\")) {\n            p.setInt(1, id);\n            p.setInt(2, qty);\n            return p.executeUpdate();\n        }\n    }\n\n    int update(int id, int qty) throws SQLException {\n        try (PreparedStatement p = db.prepareStatement(\n                \"UPDATE Stock SET qty = ? WHERE id = ?\")) {\n            p.setInt(1, qty);\n            p.setInt(2, id);\n            return p.executeUpdate();\n        }\n    }\n\n    OptionalInt read(int id) throws SQLException {\n        try (PreparedStatement p = db.prepareStatement(\n                \"SELECT qty FROM Stock WHERE id = ?\")) {\n            p.setInt(1, id);\n            try (ResultSet r = p.executeQuery()) {\n                return r.next() ? OptionalInt.of(r.getInt(\"qty\"))\n                                : OptionalInt.empty();\n            }\n        }\n    }\n\n    int delete(int id) throws SQLException {\n        try (PreparedStatement p = db.prepareStatement(\n                \"DELETE FROM Stock WHERE id = ?\")) {\n            p.setInt(1, id);\n            return p.executeUpdate();\n        }\n    }\n\n    public static void main(String[] args) throws SQLException {\n        try (Connection db = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n             Statement s = db.createStatement()) {\n            s.executeUpdate(\"CREATE TABLE Stock(id INTEGER PRIMARY KEY, qty INTEGER NOT NULL)\");\n            StockDao dao = new StockDao(db);\n            dao.insert(7, 12);\n            dao.update(7, 9);\n            System.out.println(dao.read(7).getAsInt());\n            dao.delete(7);\n            System.out.println(dao.read(7).isPresent() ? \"Present\" : \"Absent\");\n        }\n    }\n}",
    "output": "9\nAbsent",
    "links": [
      [
        "ucs553-l11",
        4
      ],
      [
        "ucs553-l11",
        17
      ],
      [
        "ucs553-l11",
        32
      ],
      [
        "ucs553-l11",
        39
      ],
      [
        "ucs553-l11",
        42
      ],
      [
        "ucs553-l11",
        64
      ]
    ]
  },
  {
    "id": "ucs553-mock-5",
    "paper": {
      "code": "UCS553",
      "name": "Mock · Full course",
      "key": "mock"
    },
    "number": "5",
    "page": 2,
    "subtopic": "JavaFX registration and validation",
    "topics": [
      "JavaFX controls",
      "Events",
      "Listeners"
    ],
    "source": "5 marks · CO5 · L6",
    "prompt": "Design a JavaFX registration window for a workshop. It should accept a name and a track (Web or Data), display confirmed registrations and show the running count.\n\n(a) Use a GridPane for the form, a VBox as the root and suitable JavaFX controls. Explain how the root, Scene and Stage are related. (2 marks)\n\n(b) On clicking Register, show an alert for a blank name or missing track. Otherwise append the entry to a ListView and clear the inputs. (1.5 marks)\n\n(c) Use a change listener to update the count. Explain how it differs from the button handler. (1.5 marks)",
    "given": "",
    "answer": "(a) The Stage is the top-level window. It holds a Scene whose root is a VBox. The VBox vertically stacks the form, ListView and count label. A GridPane aligns field labels with their inputs. Run with OpenJFX and the javafx.controls module.\n\n(b) The action handler trims the input and tests the selected track. On failure it displays a warning and returns before changing the list. A valid registration adds one row, clears the text and clears the selection.\n\n(c) Bind an observable integer to the list size and listen to changes in that integer. The handler reacts to the user’s action. The listener runs only when the observed count changes, including when an entry is added programmatically. Keeping the binding in a field keeps it reachable.",
    "file": "Workshop.java",
    "data": "import javafx.application.Application;\nimport javafx.beans.binding.Bindings;\nimport javafx.beans.binding.IntegerBinding;\nimport javafx.scene.Scene;\nimport javafx.scene.control.*;\nimport javafx.scene.layout.*;\nimport javafx.stage.Stage;\n\npublic class Workshop extends Application {\n    private IntegerBinding size;\n\n    @Override public void start(Stage stage) {\n        TextField name = new TextField();\n        ComboBox<String> track = new ComboBox<>();\n        track.getItems().addAll(\"Web\", \"Data\");\n        Button register = new Button(\"Register\");\n        ListView<String> entries = new ListView<>();\n        Label count = new Label(\"Total 0\");\n        GridPane form = new GridPane();\n        form.addRow(0, new Label(\"Name\"), name);\n        form.addRow(1, new Label(\"Track\"), track);\n        form.add(register, 1, 2);\n\n        register.setOnAction(event -> {\n            String value = name.getText().trim();\n            if (value.isEmpty() || track.getValue() == null) {\n                new Alert(Alert.AlertType.WARNING,\n                    \"Enter a name and select a track\").showAndWait();\n                return;\n            }\n            entries.getItems().add(value + \" - \" + track.getValue());\n            name.clear();\n            track.getSelectionModel().clearSelection();\n        });\n        size = Bindings.size(entries.getItems());\n        size.addListener((obs, oldVal, newVal) ->\n            count.setText(\"Total \" + newVal));\n\n        VBox root = new VBox(10, form, entries, count);\n        stage.setScene(new Scene(root, 360, 320));\n        stage.show();\n    }\n\n    public static void main(String[] args) { launch(args); }\n}",
    "output": "Blank name → warning, Total 0\nRiya + Web → Riya - Web, Total 1\nDev + Data → Dev - Data, Total 2",
    "links": [
      [
        "ucs553-l12",
        5
      ],
      [
        "ucs553-l12",
        40
      ],
      [
        "ucs553-l12",
        44
      ],
      [
        "ucs553-l13",
        10
      ],
      [
        "ucs553-l13",
        19
      ],
      [
        "ucs553-l13",
        30
      ]
    ]
  },
  {
    "id": "ucs553-mock-6",
    "paper": {
      "code": "UCS553",
      "name": "Mock · Full course",
      "key": "mock"
    },
    "number": "6",
    "page": 2,
    "subtopic": "Rollback and JavaFX lifecycle errors",
    "topics": [
      "Transactions",
      "JavaFX lifecycle"
    ],
    "source": "5 marks · CO4, CO5 · L4",
    "prompt": "(a) A fresh JDBC connection has auto-commit enabled. Stock for item 7 is 9. The second statement fails because issue 42 already exists. State the resulting stock and correct the transaction so both changes succeed or neither does. Reject zero stock. (2.5 marks)\n\n(b) Identify the lifecycle error in the JavaFX application. Correct the code to display the primary window, state the order of the three lifecycle callbacks and give one use for the final callback. (2.5 marks)",
    "given": "// (a) Issue(num PRIMARY KEY, item)\ntry (Statement s = db.createStatement()) {\n    s.executeUpdate(\"UPDATE Stock SET qty=qty-1 WHERE id=7\");\n    s.executeUpdate(\"INSERT INTO Issue VALUES (42,7)\");\n}\n\n// (b) Assume the required imports.\npublic class IssueWindow extends Application {\n    private Stage window;\n\n    @Override public void init() {\n        window = new Stage();\n    }\n    @Override public void start(Stage primary) {\n        window.setScene(new Scene(new Label(\"Stock\"), 240, 100));\n        window.show();\n    }\n}",
    "answer": "(a) With auto-commit, the first statement permanently reduces 9 to 8. The duplicate primary key fails independently. Start a transaction on a fresh connection before the update. The conditional update must affect exactly one row. Run the insert on the same connection, commit on success and roll back on failure. Starting at 9, the corrected failed transaction restores 9. With no stock the update count is zero, so the issue is rejected. The demonstration closes its dedicated connection when done.\n\n(b) init runs on the launcher thread. Constructing a Stage there violates the JavaFX application-thread rule. Use init for non-UI setup, start(Stage) for building and showing the supplied primary window, and stop for cleanup such as closing a database connection. The normal sequence is init → start → stop. The combined demo uses SQLite JDBC and OpenJFX with javafx.controls.",
    "file": "IssueWindow.java",
    "data": "import java.sql.*;\nimport javafx.application.Application;\nimport javafx.scene.Scene;\nimport javafx.scene.control.Label;\nimport javafx.stage.Stage;\n\npublic class IssueWindow extends Application {\n    private String message;\n\n    static void issue(Connection db) throws SQLException {\n        db.setAutoCommit(false);\n        try {\n            try (Statement s = db.createStatement()) {\n                int rows = s.executeUpdate(\n                    \"UPDATE Stock SET qty=qty-1 WHERE id=7 AND qty>0\");\n                if (rows != 1) throw new SQLException(\"No stock\");\n                s.executeUpdate(\"INSERT INTO Issue VALUES (42,7)\");\n            }\n            db.commit();\n        } catch (SQLException ex) {\n            db.rollback();\n            throw ex;\n        }\n    }\n\n    @Override public void init() throws SQLException {\n        try (Connection db = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n             Statement s = db.createStatement()) {\n            s.executeUpdate(\"CREATE TABLE Stock(id INTEGER PRIMARY KEY, qty INTEGER)\");\n            s.executeUpdate(\"CREATE TABLE Issue(num INTEGER PRIMARY KEY, item INTEGER)\");\n            s.executeUpdate(\"INSERT INTO Stock VALUES (7,9)\");\n            s.executeUpdate(\"INSERT INTO Issue VALUES (42,7)\");\n            try {\n                issue(db);\n            } catch (SQLException ex) {\n                System.out.println(ex.getMessage());\n            }\n            try (ResultSet r = s.executeQuery(\"SELECT qty FROM Stock WHERE id=7\")) {\n                if (r.next()) message = \"Stock \" + r.getInt(1);\n            }\n        }\n    }\n\n    @Override public void start(Stage primary) {\n        primary.setScene(new Scene(new Label(message), 240, 100));\n        primary.show();\n    }\n\n    @Override public void stop() {\n        System.out.println(\"Window closed\");\n    }\n\n    public static void main(String[] args) { launch(args); }\n}",
    "output": "The duplicate key is reported. The window displays Stock 9.\nClosing the window prints Window closed.",
    "links": [
      [
        "ucs553-l11",
        56
      ],
      [
        "ucs553-l11",
        58
      ],
      [
        "ucs553-l12",
        6
      ],
      [
        "ucs553-l12",
        18
      ],
      [
        "ucs553-l12",
        21
      ],
      [
        "ucs553-l12",
        25
      ]
    ]
  }
];
