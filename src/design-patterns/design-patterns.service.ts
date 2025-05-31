import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DesignPattern, DesignPatternDocument } from './schemas/design-pattern.schema';

@Injectable()
export class DesignPatternsService {
  private readonly logger = new Logger(DesignPatternsService.name);

  constructor(
    @InjectModel(DesignPattern.name)
    private designPatternModel: Model<DesignPatternDocument>,
  ) {}

  async create(createDesignPatternDto: any): Promise<DesignPattern> {
    const createdPattern = new this.designPatternModel(createDesignPatternDto);
    return createdPattern.save();
  }

  async findAll(): Promise<DesignPattern[]> {
    this.logger.debug('Finding all patterns...');
    const patterns = await this.designPatternModel.find().exec();
    this.logger.debug(`Found ${patterns.length} patterns`);
    return patterns;
  }

  async findById(id: string): Promise<DesignPatternDocument> {
    const pattern = await this.designPatternModel.findById(id).exec();
    if (!pattern) {
      throw new NotFoundException(`Design pattern with ID ${id} not found`);
    }
    return pattern;
  }

  async findByCategory(category: string): Promise<DesignPattern[]> {
    return this.designPatternModel.find({ category }).exec();
  }

  async update(id: string, updateDesignPatternDto: any): Promise<DesignPattern> {
    const updatedPattern = await this.designPatternModel
      .findByIdAndUpdate(id, updateDesignPatternDto, { new: true })
      .exec();
    if (!updatedPattern) {
      throw new NotFoundException(`Design pattern with ID ${id} not found`);
    }
    return updatedPattern;
  }

  async remove(id: string): Promise<void> {
    const result = await this.designPatternModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Design pattern with ID ${id} not found`);
    }
  }

  async addExample(id: string, example: any): Promise<DesignPatternDocument> {
    const pattern = await this.findById(id);
    pattern.examples.push(example);
    return pattern.save();
  }

  async updateDifficulty(id: string, difficulty: 'EASY' | 'MEDIUM' | 'HARD'): Promise<DesignPatternDocument> {
    const pattern = await this.findById(id);
    pattern.difficulty = difficulty;
    return pattern.save();
  }

  async addQuiz(id: string, quiz: any): Promise<DesignPatternDocument> {
    const pattern = await this.findById(id);
    pattern.quizzes.push(quiz);
    return pattern.save();
  }

  async seedPatterns() {
    const patterns = [
      {
        name: 'Singleton',
        nameRu: 'Одиночка',
        description: 'Ensures a class has only one instance and provides a global point of access to it.',
        descriptionRu: 'Гарантирует, что у класса есть только один экземпляр, и предоставляет глобальную точку доступа к нему.',
        category: 'CREATIONAL',
        difficulty: 'BEGINNER',
        examples: [
          'Database connection',
          'Configuration manager',
          'Logger'
        ],
        examplesRu: [
          'Подключение к базе данных',
          'Менеджер конфигурации',
          'Логгер'
        ],
        useCases: [
          'When you need to ensure only one instance of a class exists',
          'When you want to provide global access to that instance'
        ],
        useCasesRu: [
          'Когда нужно гарантировать существование только одного экземпляра класса',
          'Когда нужно обеспечить глобальный доступ к этому экземпляру'
        ],
        codeExample: `class Singleton {
  private static instance: Singleton;
  private constructor() {}
  
  public static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}`,
        structure: `Singleton
├── -instance: Singleton
├── -constructor()
└── +getInstance(): Singleton`,
        example: `// Database connection singleton
class DatabaseConnection {
  private static instance: DatabaseConnection;
  private connection: any;

  private constructor() {
    this.connection = this.initializeConnection();
  }

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  private initializeConnection() {
    // Initialize database connection
    return { connected: true };
  }

  public query(sql: string) {
    // Execute query using the connection
    return \`Executing: \${sql}\`;
  }
}`,
        exercise: `Implement a Configuration Manager using the Singleton pattern. The Configuration Manager should:
1. Load configuration from a file
2. Cache the configuration in memory
3. Provide methods to access configuration values
4. Ensure only one instance exists throughout the application

Requirements:
- Use TypeScript
- Implement proper error handling
- Add unit tests
- Document your implementation`,
        quizzes: [
          {
            question: 'What is the main purpose of the Singleton pattern?',
            options: [
              'To create multiple instances of a class',
              'To ensure only one instance of a class exists',
              'To create a new instance every time',
              'To destroy existing instances'
            ],
            correctAnswer: 1
          }
        ]
      },
      {
        name: 'Factory Method',
        nameRu: 'Фабричный метод',
        description: 'Defines an interface for creating an object, but lets subclasses decide which class to instantiate.',
        descriptionRu: 'Определяет интерфейс для создания объекта, но позволяет подклассам решать, какой класс инстанцировать.',
        category: 'CREATIONAL',
        difficulty: 'INTERMEDIATE',
        examples: [
          'UI component creation',
          'Document creation in word processors',
          'Game object creation'
        ],
        examplesRu: [
          'Создание UI компонентов',
          'Создание документов в текстовых процессорах',
          'Создание игровых объектов'
        ],
        useCases: [
          'When a class cannot anticipate the class of objects it must create',
          'When a class wants its subclasses to specify the objects it creates'
        ],
        useCasesRu: [
          'Когда класс не может предвидеть класс объектов, которые он должен создать',
          'Когда класс хочет, чтобы его подклассы определяли создаваемые объекты'
        ],
        codeExample: `interface Product {
  operation(): string;
}

class ConcreteProduct implements Product {
  operation(): string {
    return 'ConcreteProduct operation';
  }
}

abstract class Creator {
  abstract factoryMethod(): Product;
  
  someOperation(): string {
    const product = this.factoryMethod();
    return product.operation();
  }
}`,
        structure: `Creator
├── +factoryMethod(): Product
└── +someOperation(): string

Product
└── +operation(): string

ConcreteCreator
└── +factoryMethod(): Product

ConcreteProduct
└── +operation(): string`,
        example: `// Document creation in a word processor
interface Document {
  render(): string;
}

class TextDocument implements Document {
  render(): string {
    return 'Rendering text document';
  }
}

class SpreadsheetDocument implements Document {
  render(): string {
    return 'Rendering spreadsheet document';
  }
}

abstract class DocumentCreator {
  abstract createDocument(): Document;
  
  processDocument(): string {
    const doc = this.createDocument();
    return doc.render();
  }
}

class TextDocumentCreator extends DocumentCreator {
  createDocument(): Document {
    return new TextDocument();
  }
}

class SpreadsheetDocumentCreator extends DocumentCreator {
  createDocument(): Document {
    return new SpreadsheetDocument();
  }
}`,
        exercise: `Implement a UI Component Factory using the Factory Method pattern. The factory should:
1. Create different types of UI components (Button, Input, Select)
2. Allow for easy addition of new component types
3. Handle component initialization and configuration
4. Support different themes/styles

Requirements:
- Use TypeScript
- Implement at least 3 different component types
- Add proper error handling
- Include unit tests
- Document your implementation`,
        quizzes: [
          {
            question: 'What is the key benefit of using the Factory Method pattern?',
            options: [
              'It creates objects directly',
              'It allows subclasses to decide which class to instantiate',
              'It always creates the same type of object',
              'It prevents object creation'
            ],
            correctAnswer: 1
          }
        ]
      }
    ];

    // Clear existing patterns
    await this.designPatternModel.deleteMany({});

    // Insert new patterns
    await this.designPatternModel.insertMany(patterns);

    return patterns;
  }

  async findOne(id: string): Promise<DesignPattern> {
    return this.designPatternModel.findById(id).exec();
  }
} 