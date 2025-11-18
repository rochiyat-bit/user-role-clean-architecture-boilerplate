/**
 * Cloudinary Storage Implementation
 * Handles file uploads to Cloudinary
 */

import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';

export interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

export class CloudinaryStorage {
  constructor(private readonly config: CloudinaryConfig) {
    cloudinary.config({
      cloud_name: config.cloudName,
      api_key: config.apiKey,
      api_secret: config.apiSecret,
    });
  }

  async uploadImage(
    file: Buffer | string,
    options?: {
      folder?: string;
      publicId?: string;
      transformation?: any;
    }
  ): Promise<UploadApiResponse> {
    try {
      const uploadOptions: any = {
        folder: options?.folder || 'employees',
        resource_type: 'auto',
      };

      if (options?.publicId) {
        uploadOptions.public_id = options.publicId;
      }

      if (options?.transformation) {
        uploadOptions.transformation = options.transformation;
      }

      let result: UploadApiResponse;

      if (Buffer.isBuffer(file)) {
        // Upload from buffer
        result = await new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            uploadOptions,
            (error, result) => {
              if (error) reject(error);
              else resolve(result!);
            }
          );
          uploadStream.end(file);
        });
      } else {
        // Upload from file path or URL
        result = await cloudinary.uploader.upload(file, uploadOptions);
      }

      return result;
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw new Error('Failed to upload image');
    }
  }

  async deleteImage(publicId: string): Promise<void> {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (error) {
      console.error('Cloudinary delete error:', error);
      throw new Error('Failed to delete image');
    }
  }

  async uploadProfilePhoto(file: Buffer, userId: string): Promise<string> {
    const result = await this.uploadImage(file, {
      folder: 'employees/profiles',
      publicId: `profile_${userId}`,
      transformation: {
        width: 400,
        height: 400,
        crop: 'fill',
        gravity: 'face',
        quality: 'auto',
        fetch_format: 'auto',
      },
    });

    return result.secure_url;
  }

  getOptimizedUrl(publicId: string, options?: { width?: number; height?: number }): string {
    return cloudinary.url(publicId, {
      width: options?.width || 200,
      height: options?.height || 200,
      crop: 'fill',
      quality: 'auto',
      fetch_format: 'auto',
    });
  }
}
