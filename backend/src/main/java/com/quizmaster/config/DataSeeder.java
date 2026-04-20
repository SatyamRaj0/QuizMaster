package com.quizmaster.config;

import com.quizmaster.model.*;
import com.quizmaster.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final QuizRepository quizRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        log.info("Seeding initial data...");

        // Create admin user
        User admin = User.builder()
                .username("admin")
                .email("admin@quizmaster.com")
                .password(passwordEncoder.encode("admin123"))
                .role(User.Role.ADMIN)
                .totalPoints(1500)
                .quizzesCompleted(12)
                .streak(5)
                .build();
        userRepository.save(admin);

        // Create demo user
        User demo = User.builder()
                .username("demo")
                .email("demo@quizmaster.com")
                .password(passwordEncoder.encode("demo123"))
                .totalPoints(800)
                .quizzesCompleted(6)
                .streak(3)
                .build();
        userRepository.save(demo);

        // ---- Quiz 1: Science ----
        Quiz scienceQuiz = Quiz.builder()
                .title("Fundamental Physics")
                .description("Test your knowledge of core physics concepts from mechanics to quantum theory.")
                .category(Quiz.Category.SCIENCE)
                .difficulty(Quiz.Difficulty.MEDIUM)
                .timeLimitSeconds(300)
                .passingScore(70)
                .createdBy(admin)
                .totalAttempts(42)
                .averageScore(68.5)
                .build();

        Question q1 = new Question();
        q1.setQuiz(scienceQuiz); q1.setText("What is the speed of light in a vacuum?");
        q1.setType(Question.QuestionType.MULTIPLE_CHOICE);
        q1.setOptions(List.of("299,792,458 m/s", "300,000,000 m/s", "186,000 miles/s", "3 × 10^8 km/s"));
        q1.setCorrectAnswer("299,792,458 m/s");
        q1.setExplanation("The exact speed of light is 299,792,458 metres per second, often approximated as 3×10⁸ m/s.");
        q1.setPoints(10); q1.setOrderIndex(0);

        Question q2 = new Question();
        q2.setQuiz(scienceQuiz); q2.setText("Which law states that F = ma?");
        q2.setType(Question.QuestionType.MULTIPLE_CHOICE);
        q2.setOptions(List.of("Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Hooke's Law"));
        q2.setCorrectAnswer("Newton's Second Law");
        q2.setExplanation("Newton's Second Law of Motion states Force equals mass times acceleration (F=ma).");
        q2.setPoints(10); q2.setOrderIndex(1);

        Question q3 = new Question();
        q3.setQuiz(scienceQuiz); q3.setText("The smallest unit of matter is called an atom.");
        q3.setType(Question.QuestionType.TRUE_FALSE);
        q3.setOptions(List.of("True", "False"));
        q3.setCorrectAnswer("False");
        q3.setExplanation("Atoms are made of even smaller particles: protons, neutrons, and electrons. Quarks are smaller still.");
        q3.setPoints(10); q3.setOrderIndex(2);

        Question q4 = new Question();
        q4.setQuiz(scienceQuiz); q4.setText("What phenomenon does E=mc² describe?");
        q4.setType(Question.QuestionType.MULTIPLE_CHOICE);
        q4.setOptions(List.of("Gravitational force", "Mass-energy equivalence", "Electromagnetic induction", "Nuclear fission"));
        q4.setCorrectAnswer("Mass-energy equivalence");
        q4.setExplanation("Einstein's famous equation describes the equivalence of mass (m) and energy (E), with c being the speed of light.");
        q4.setPoints(15); q4.setOrderIndex(3);

        Question q5 = new Question();
        q5.setQuiz(scienceQuiz); q5.setText("What is the unit of electrical resistance?");
        q5.setType(Question.QuestionType.MULTIPLE_CHOICE);
        q5.setOptions(List.of("Volt", "Ampere", "Ohm", "Watt"));
        q5.setCorrectAnswer("Ohm");
        q5.setExplanation("Electrical resistance is measured in Ohms (Ω), named after physicist Georg Simon Ohm.");
        q5.setPoints(10); q5.setOrderIndex(4);

        scienceQuiz.setQuestions(List.of(q1, q2, q3, q4, q5));
        quizRepository.save(scienceQuiz);

        // ---- Quiz 2: Technology ----
        Quiz techQuiz = Quiz.builder()
                .title("Web Development Mastery")
                .description("Deep dive into modern web technologies, frameworks, and best practices.")
                .category(Quiz.Category.TECHNOLOGY)
                .difficulty(Quiz.Difficulty.HARD)
                .timeLimitSeconds(240)
                .passingScore(75)
                .createdBy(admin)
                .totalAttempts(87)
                .averageScore(61.2)
                .build();

        Question t1 = new Question();
        t1.setQuiz(techQuiz); t1.setText("Which HTTP status code indicates 'Not Found'?");
        t1.setType(Question.QuestionType.MULTIPLE_CHOICE);
        t1.setOptions(List.of("200", "301", "404", "500"));
        t1.setCorrectAnswer("404");
        t1.setExplanation("HTTP 404 means the server cannot find the requested resource.");
        t1.setPoints(10); t1.setOrderIndex(0);

        Question t2 = new Question();
        t2.setQuiz(techQuiz); t2.setText("What does REST stand for?");
        t2.setType(Question.QuestionType.MULTIPLE_CHOICE);
        t2.setOptions(List.of("Representational State Transfer", "Remote Execution Standard Tool", "Reactive Event Stream Technology", "Resource Encapsulation Standard Transfer"));
        t2.setCorrectAnswer("Representational State Transfer");
        t2.setExplanation("REST (Representational State Transfer) is an architectural style for distributed hypermedia systems.");
        t2.setPoints(10); t2.setOrderIndex(1);

        Question t3 = new Question();
        t3.setQuiz(techQuiz); t3.setText("Which of these is NOT a JavaScript framework?");
        t3.setType(Question.QuestionType.MULTIPLE_CHOICE);
        t3.setOptions(List.of("React", "Vue", "Django", "Angular"));
        t3.setCorrectAnswer("Django");
        t3.setExplanation("Django is a Python web framework. React, Vue, and Angular are JavaScript frameworks.");
        t3.setPoints(10); t3.setOrderIndex(2);

        Question t4 = new Question();
        t4.setQuiz(techQuiz); t4.setText("SQL databases are always faster than NoSQL databases.");
        t4.setType(Question.QuestionType.TRUE_FALSE);
        t4.setOptions(List.of("True", "False"));
        t4.setCorrectAnswer("False");
        t4.setExplanation("Performance depends on the use case. NoSQL can be faster for certain workloads like unstructured data at scale.");
        t4.setPoints(10); t4.setOrderIndex(3);

        Question t5 = new Question();
        t5.setQuiz(techQuiz); t5.setText("What is the time complexity of binary search?");
        t5.setType(Question.QuestionType.MULTIPLE_CHOICE);
        t5.setOptions(List.of("O(1)", "O(n)", "O(log n)", "O(n²)"));
        t5.setCorrectAnswer("O(log n)");
        t5.setExplanation("Binary search halves the search space each iteration, giving logarithmic time complexity.");
        t5.setPoints(15); t5.setOrderIndex(4);

        Question t6 = new Question();
        t6.setQuiz(techQuiz); t6.setText("Which protocol does HTTPS use for encryption?");
        t6.setType(Question.QuestionType.MULTIPLE_CHOICE);
        t6.setOptions(List.of("SSH", "TLS", "FTP", "SMTP"));
        t6.setCorrectAnswer("TLS");
        t6.setExplanation("HTTPS uses TLS (Transport Layer Security) to encrypt data in transit, replacing the older SSL protocol.");
        t6.setPoints(15); t6.setOrderIndex(5);

        techQuiz.setQuestions(List.of(t1, t2, t3, t4, t5, t6));
        quizRepository.save(techQuiz);

        // ---- Quiz 3: History ----
        Quiz historyQuiz = Quiz.builder()
                .title("World History: Ancient Civilizations")
                .description("Journey through the ancient world — from Mesopotamia to Rome.")
                .category(Quiz.Category.HISTORY)
                .difficulty(Quiz.Difficulty.EASY)
                .timeLimitSeconds(360)
                .passingScore(60)
                .createdBy(admin)
                .totalAttempts(134)
                .averageScore(74.3)
                .build();

        Question h1 = new Question();
        h1.setQuiz(historyQuiz); h1.setText("Which ancient wonder was located in Alexandria, Egypt?");
        h1.setType(Question.QuestionType.MULTIPLE_CHOICE);
        h1.setOptions(List.of("The Colossus of Rhodes", "The Lighthouse of Alexandria", "The Hanging Gardens", "The Temple of Artemis"));
        h1.setCorrectAnswer("The Lighthouse of Alexandria");
        h1.setExplanation("The Lighthouse of Alexandria (Pharos) was one of the Seven Wonders of the Ancient World, guiding sailors for centuries.");
        h1.setPoints(10); h1.setOrderIndex(0);

        Question h2 = new Question();
        h2.setQuiz(historyQuiz); h2.setText("Julius Caesar was assassinated on the Ides of March.");
        h2.setType(Question.QuestionType.TRUE_FALSE);
        h2.setOptions(List.of("True", "False"));
        h2.setCorrectAnswer("True");
        h2.setExplanation("Julius Caesar was assassinated on March 15, 44 BC — the Ides of March — by a group of Roman senators.");
        h2.setPoints(10); h2.setOrderIndex(1);

        Question h3 = new Question();
        h3.setQuiz(historyQuiz); h3.setText("Which river was considered the cradle of Egyptian civilization?");
        h3.setType(Question.QuestionType.MULTIPLE_CHOICE);
        h3.setOptions(List.of("Tigris", "Euphrates", "Nile", "Indus"));
        h3.setCorrectAnswer("Nile");
        h3.setExplanation("The Nile River provided fertile land and water for ancient Egyptians, making it central to their civilization.");
        h3.setPoints(10); h3.setOrderIndex(2);

        Question h4 = new Question();
        h4.setQuiz(historyQuiz); h4.setText("The first Olympic Games were held in which ancient Greek city?");
        h4.setType(Question.QuestionType.MULTIPLE_CHOICE);
        h4.setOptions(List.of("Athens", "Sparta", "Olympia", "Corinth"));
        h4.setCorrectAnswer("Olympia");
        h4.setExplanation("The ancient Olympic Games were held in Olympia, Greece, beginning in 776 BC in honor of Zeus.");
        h4.setPoints(10); h4.setOrderIndex(3);

        historyQuiz.setQuestions(List.of(h1, h2, h3, h4));
        quizRepository.save(historyQuiz);

        // ---- Quiz 4: Mathematics ----
        Quiz mathQuiz = Quiz.builder()
                .title("Mathematical Reasoning")
                .description("Challenge your problem-solving skills with logic, algebra, and number theory.")
                .category(Quiz.Category.MATHEMATICS)
                .difficulty(Quiz.Difficulty.EXPERT)
                .timeLimitSeconds(420)
                .passingScore(80)
                .createdBy(admin)
                .totalAttempts(56)
                .averageScore(52.1)
                .build();

        Question m1 = new Question();
        m1.setQuiz(mathQuiz); m1.setText("What is the value of π (pi) to 4 decimal places?");
        m1.setType(Question.QuestionType.MULTIPLE_CHOICE);
        m1.setOptions(List.of("3.1415", "3.1416", "3.1417", "3.1418"));
        m1.setCorrectAnswer("3.1416");
        m1.setExplanation("Pi (π) ≈ 3.14159265..., which rounds to 3.1416 at 4 decimal places.");
        m1.setPoints(10); m1.setOrderIndex(0);

        Question m2 = new Question();
        m2.setQuiz(mathQuiz); m2.setText("A prime number has exactly how many factors?");
        m2.setType(Question.QuestionType.MULTIPLE_CHOICE);
        m2.setOptions(List.of("1", "2", "3", "Infinite"));
        m2.setCorrectAnswer("2");
        m2.setExplanation("A prime number has exactly 2 factors: 1 and itself. The number 1 is not prime as it has only one factor.");
        m2.setPoints(10); m2.setOrderIndex(1);

        Question m3 = new Question();
        m3.setQuiz(mathQuiz); m3.setText("Zero is considered an even number.");
        m3.setType(Question.QuestionType.TRUE_FALSE);
        m3.setOptions(List.of("True", "False"));
        m3.setCorrectAnswer("True");
        m3.setExplanation("Zero is even because it is divisible by 2 with no remainder (0 ÷ 2 = 0).");
        m3.setPoints(15); m3.setOrderIndex(2);

        Question m4 = new Question();
        m4.setQuiz(mathQuiz); m4.setText("What is the Fibonacci sequence rule?");
        m4.setType(Question.QuestionType.MULTIPLE_CHOICE);
        m4.setOptions(List.of("Each number doubles", "Each number is the sum of the two before it", "Each number is a prime", "Each number is squared"));
        m4.setCorrectAnswer("Each number is the sum of the two before it");
        m4.setExplanation("The Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13... Each term is the sum of the previous two terms.");
        m4.setPoints(10); m4.setOrderIndex(3);

        Question m5 = new Question();
        m5.setQuiz(mathQuiz); m5.setText("What is the derivative of sin(x)?");
        m5.setType(Question.QuestionType.MULTIPLE_CHOICE);
        m5.setOptions(List.of("-cos(x)", "cos(x)", "-sin(x)", "tan(x)"));
        m5.setCorrectAnswer("cos(x)");
        m5.setExplanation("The derivative of sin(x) with respect to x is cos(x). This is a fundamental calculus identity.");
        m5.setPoints(20); m5.setOrderIndex(4);

        mathQuiz.setQuestions(List.of(m1, m2, m3, m4, m5));
        quizRepository.save(mathQuiz);

        // ---- Quiz 5: General Knowledge ----
        Quiz generalQuiz = Quiz.builder()
                .title("Ultimate General Knowledge")
                .description("From capitals to creatures — how well-rounded is your knowledge?")
                .category(Quiz.Category.GENERAL)
                .difficulty(Quiz.Difficulty.MEDIUM)
                .timeLimitSeconds(300)
                .passingScore(65)
                .createdBy(demo)
                .totalAttempts(201)
                .averageScore(71.8)
                .build();

        Question g1 = new Question();
        g1.setQuiz(generalQuiz); g1.setText("What is the capital of Australia?");
        g1.setType(Question.QuestionType.MULTIPLE_CHOICE);
        g1.setOptions(List.of("Sydney", "Melbourne", "Canberra", "Brisbane"));
        g1.setCorrectAnswer("Canberra");
        g1.setExplanation("Canberra is the capital of Australia, chosen as a compromise between Sydney and Melbourne.");
        g1.setPoints(10); g1.setOrderIndex(0);

        Question g2 = new Question();
        g2.setQuiz(generalQuiz); g2.setText("Which element has the chemical symbol 'Au'?");
        g2.setType(Question.QuestionType.MULTIPLE_CHOICE);
        g2.setOptions(List.of("Silver", "Aluminum", "Gold", "Argon"));
        g2.setCorrectAnswer("Gold");
        g2.setExplanation("'Au' comes from the Latin word 'Aurum', meaning gold.");
        g2.setPoints(10); g2.setOrderIndex(1);

        Question g3 = new Question();
        g3.setQuiz(generalQuiz); g3.setText("A group of crows is called a murder.");
        g3.setType(Question.QuestionType.TRUE_FALSE);
        g3.setOptions(List.of("True", "False"));
        g3.setCorrectAnswer("True");
        g3.setExplanation("A group of crows is indeed called a 'murder', one of the many colorful collective nouns in English.");
        g3.setPoints(10); g3.setOrderIndex(2);

        Question g4 = new Question();
        g4.setQuiz(generalQuiz); g4.setText("How many bones does an adult human body have?");
        g4.setType(Question.QuestionType.MULTIPLE_CHOICE);
        g4.setOptions(List.of("196", "206", "216", "226"));
        g4.setCorrectAnswer("206");
        g4.setExplanation("Adult humans have 206 bones. Babies are born with about 270–300 bones, which fuse as they grow.");
        g4.setPoints(10); g4.setOrderIndex(3);

        Question g5 = new Question();
        g5.setQuiz(generalQuiz); g5.setText("Which planet has the most moons in our solar system?");
        g5.setType(Question.QuestionType.MULTIPLE_CHOICE);
        g5.setOptions(List.of("Jupiter", "Saturn", "Uranus", "Neptune"));
        g5.setCorrectAnswer("Saturn");
        g5.setExplanation("Saturn leads with 146 confirmed moons as of recent discoveries, surpassing Jupiter's 95.");
        g5.setPoints(15); g5.setOrderIndex(4);

        generalQuiz.setQuestions(List.of(g1, g2, g3, g4, g5));
        quizRepository.save(generalQuiz);

        log.info("Data seeding complete. 5 quizzes, 2 users created.");
        log.info("Login: admin/admin123 or demo/demo123");
    }
}
