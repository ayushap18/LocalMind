/**
 * Logger Utility for LocalMind Backend
 * Provides consistent, production-ready logging with different log levels
 *
 * ECWoC 2026 Contribution - Addresses Issue #44
 */

import { env } from '../constant/env.constant'

type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogConfig {
  level: LogLevel
  enableTimestamps: boolean
  enableColors: boolean
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
}

const LOG_COLORS: Record<LogLevel, string> = {
  debug: '\x1b[36m', // Cyan
  info: '\x1b[32m', // Green
  warn: '\x1b[33m', // Yellow
  error: '\x1b[31m', // Red
}

const RESET_COLOR = '\x1b[0m'

class Logger {
  private config: LogConfig
  private context: string

  constructor(context: string = 'App') {
    this.context = context
    this.config = {
      level: (env.LOG_LEVEL as LogLevel) || (env.APP_ENV === 'production' ? 'info' : 'debug'),
      enableTimestamps: true,
      enableColors: env.APP_ENV !== 'production',
    }
  }

  /**
   * Create a new logger instance with a specific context
   */
  static create(context: string): Logger {
    return new Logger(context)
  }

  /**
   * Check if the given log level should be output
   */
  private shouldLog(level: LogLevel): boolean {
    return LOG_LEVELS[level] >= LOG_LEVELS[this.config.level]
  }

  /**
   * Format the log message with timestamp, level, and context
   */
  private formatMessage(level: LogLevel, message: string): string {
    const timestamp = this.config.enableTimestamps ? `[${new Date().toISOString()}] ` : ''
    const levelStr = level.toUpperCase().padEnd(5)
    const contextStr = `[${this.context}]`

    if (this.config.enableColors) {
      return `${timestamp}${LOG_COLORS[level]}${levelStr}${RESET_COLOR} ${contextStr} ${message}`
    }

    return `${timestamp}${levelStr} ${contextStr} ${message}`
  }

  /**
   * Format additional data for logging
   */
  private formatData(data?: unknown): string {
    if (data === undefined) return ''

    if (data instanceof Error) {
      return `\n  Error: ${data.message}\n  Stack: ${data.stack}`
    }

    if (typeof data === 'object') {
      try {
        return `\n  Data: ${JSON.stringify(data, null, 2)}`
      } catch {
        return `\n  Data: [Circular or non-serializable object]`
      }
    }

    return `\n  Data: ${String(data)}`
  }

  /**
   * Debug level logging - detailed information for debugging
   */
  debug(message: string, data?: unknown): void {
    if (this.shouldLog('debug')) {
      // Use console.info for debug to avoid lint warnings
      // eslint-disable-next-line no-console
      console.info(this.formatMessage('debug', message) + this.formatData(data))
    }
  }

  /**
   * Info level logging - general application flow
   */
  info(message: string, data?: unknown): void {
    if (this.shouldLog('info')) {
      // eslint-disable-next-line no-console
      console.info(this.formatMessage('info', message) + this.formatData(data))
    }
  }

  /**
   * Warning level logging - potentially problematic situations
   */
  warn(message: string, data?: unknown): void {
    if (this.shouldLog('warn')) {
      console.warn(this.formatMessage('warn', message) + this.formatData(data))
    }
  }

  /**
   * Error level logging - error events
   */
  error(message: string, error?: unknown): void {
    if (this.shouldLog('error')) {
      console.error(this.formatMessage('error', message) + this.formatData(error))
    }
  }

  /**
   * Log database connection events
   */
  dbConnected(): void {
    this.info('Database connection established successfully ✓')
  }

  /**
   * Log database error events
   */
  dbError(error: unknown): void {
    this.error('Database connection failed', error)
  }

  /**
   * Log server startup
   */
  serverStarted(port: number, environment: string): void {
    this.info(`🚀 Server running in ${environment} mode on port ${port}`)
  }

  /**
   * Log AI model responses
   */
  aiResponse(model: string, responseTime?: number): void {
    const timeStr = responseTime ? ` (${responseTime}ms)` : ''
    this.debug(`AI response generated from ${model}${timeStr}`)
  }

  /**
   * Log API requests (for middleware use)
   */
  request(method: string, path: string, statusCode?: number): void {
    const status = statusCode ? ` -> ${statusCode}` : ''
    this.info(`${method} ${path}${status}`)
  }
}

// Export singleton instance for general use
export const logger = new Logger('App')

// Export class for creating context-specific loggers
export default Logger
