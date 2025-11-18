/**
 * Socket.io Manager
 * Manages WebSocket connections and real-time events
 */

import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import { verify } from 'jsonwebtoken';

export interface SocketConfig {
  corsOrigin: string;
  jwtSecret: string;
}

export interface AuthenticatedSocket extends Socket {
  userId?: string;
  email?: string;
}

export class SocketManager {
  private io: Server;
  private userSockets: Map<string, Set<string>> = new Map(); // userId -> Set of socket IDs

  constructor(httpServer: HttpServer, private readonly config: SocketConfig) {
    this.io = new Server(httpServer, {
      cors: {
        origin: config.corsOrigin,
        credentials: true,
      },
    });

    this.setupMiddleware();
    this.setupEventHandlers();
  }

  private setupMiddleware(): void {
    // Authentication middleware
    this.io.use((socket: AuthenticatedSocket, next) => {
      try {
        const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];

        if (!token) {
          return next(new Error('Authentication token missing'));
        }

        const decoded = verify(token, this.config.jwtSecret) as { userId: string; email: string };
        socket.userId = decoded.userId;
        socket.email = decoded.email;

        next();
      } catch (error) {
        next(new Error('Authentication failed'));
      }
    });
  }

  private setupEventHandlers(): void {
    this.io.on('connection', (socket: AuthenticatedSocket) => {
      console.log(`User connected: ${socket.userId} (${socket.id})`);

      // Track user socket
      if (socket.userId) {
        if (!this.userSockets.has(socket.userId)) {
          this.userSockets.set(socket.userId, new Set());
        }
        this.userSockets.get(socket.userId)!.add(socket.id);

        // Join user-specific room
        socket.join(`user:${socket.userId}`);
      }

      // Handle disconnection
      socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.userId} (${socket.id})`);

        if (socket.userId) {
          const sockets = this.userSockets.get(socket.userId);
          if (sockets) {
            sockets.delete(socket.id);
            if (sockets.size === 0) {
              this.userSockets.delete(socket.userId);
            }
          }
        }
      });

      // Custom event handlers can be added here
      this.setupCustomHandlers(socket);
    });
  }

  private setupCustomHandlers(socket: AuthenticatedSocket): void {
    // Add custom event handlers here
    socket.on('ping', () => {
      socket.emit('pong');
    });
  }

  // Public methods for emitting events

  /**
   * Emit event to specific user
   */
  emitToUser(userId: string, event: string, data: any): void {
    this.io.to(`user:${userId}`).emit(event, data);
  }

  /**
   * Emit role update notification
   */
  notifyRoleUpdate(userId: string, roleData: any): void {
    this.emitToUser(userId, 'role:updated', roleData);
  }

  /**
   * Emit employee creation notification
   */
  notifyEmployeeCreated(data: any): void {
    this.io.emit('employee:created', data);
  }

  /**
   * Emit employee update notification
   */
  notifyEmployeeUpdated(data: any): void {
    this.io.emit('employee:updated', data);
  }

  /**
   * Emit employee deletion notification
   */
  notifyEmployeeDeleted(employeeId: string): void {
    this.io.emit('employee:deleted', { employeeId });
  }

  /**
   * Emit permission change notification
   */
  notifyPermissionsChanged(roleId: string, permissions: any[]): void {
    this.io.emit('permissions:changed', { roleId, permissions });
  }

  /**
   * Broadcast to all connected clients
   */
  broadcast(event: string, data: any): void {
    this.io.emit(event, data);
  }

  /**
   * Get number of connected clients for a user
   */
  getUserConnectionCount(userId: string): number {
    return this.userSockets.get(userId)?.size || 0;
  }

  /**
   * Check if user is online
   */
  isUserOnline(userId: string): boolean {
    return this.userSockets.has(userId);
  }

  getIO(): Server {
    return this.io;
  }
}
