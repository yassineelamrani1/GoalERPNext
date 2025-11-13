import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertProjectSchema,
  insertTaskSchema,
  insertDailyReportSchema,
  insertPhotoSchema,
  insertSupplierSchema,
  insertItemSchema,
  insertWarehouseSchema,
  insertStockMovementSchema,
  insertBomSchema,
  insertPurchaseOrderSchema,
  insertPurchaseOrderItemSchema,
  insertConsumptionRecordSchema,
  insertTruckSchema,
  insertConcreteOrderSchema,
  insertBatchSchema,
  insertDispatchSchema,
  insertGpsLogSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // ==================== Dashboard ====================
  app.get("/api/dashboard/stats", async (_req: Request, res: Response) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Dashboard stats error:", error);
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  // ==================== Projects ====================
  app.get("/api/projects", async (_req: Request, res: Response) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      console.error("Get projects error:", error);
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const project = await storage.getProjectById(id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error("Get project error:", error);
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  app.post("/api/projects", async (req: Request, res: Response) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      console.error("Create project error:", error);
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  app.patch("/api/projects/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const project = await storage.updateProject(id, req.body);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error("Update project error:", error);
      res.status(400).json({ error: "Failed to update project" });
    }
  });

  app.delete("/api/projects/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteProject(id);
      if (!success) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Delete project error:", error);
      res.status(500).json({ error: "Failed to delete project" });
    }
  });

  // ==================== Tasks ====================
  app.get("/api/tasks", async (_req: Request, res: Response) => {
    try {
      const tasks = await storage.getAllTasks();
      res.json(tasks);
    } catch (error) {
      console.error("Get tasks error:", error);
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.get("/api/projects/:projectId/tasks", async (req: Request, res: Response) => {
    try {
      const projectId = parseInt(req.params.projectId);
      const tasks = await storage.getTasksByProjectId(projectId);
      res.json(tasks);
    } catch (error) {
      console.error("Get project tasks error:", error);
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks", async (req: Request, res: Response) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(validatedData);
      res.status(201).json(task);
    } catch (error) {
      console.error("Create task error:", error);
      res.status(400).json({ error: "Invalid task data" });
    }
  });

  app.patch("/api/tasks/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const task = await storage.updateTask(id, req.body);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      console.error("Update task error:", error);
      res.status(400).json({ error: "Failed to update task" });
    }
  });

  // ==================== Daily Reports ====================
  app.get("/api/projects/:projectId/daily-reports", async (req: Request, res: Response) => {
    try {
      const projectId = parseInt(req.params.projectId);
      const reports = await storage.getDailyReportsByProjectId(projectId);
      res.json(reports);
    } catch (error) {
      console.error("Get daily reports error:", error);
      res.status(500).json({ error: "Failed to fetch daily reports" });
    }
  });

  app.post("/api/daily-reports", async (req: Request, res: Response) => {
    try {
      const validatedData = insertDailyReportSchema.parse(req.body);
      const report = await storage.createDailyReport(validatedData);
      res.status(201).json(report);
    } catch (error) {
      console.error("Create daily report error:", error);
      res.status(400).json({ error: "Invalid report data" });
    }
  });

  // ==================== Photos ====================
  app.get("/api/projects/:projectId/photos", async (req: Request, res: Response) => {
    try {
      const projectId = parseInt(req.params.projectId);
      const photos = await storage.getPhotosByProjectId(projectId);
      res.json(photos);
    } catch (error) {
      console.error("Get photos error:", error);
      res.status(500).json({ error: "Failed to fetch photos" });
    }
  });

  app.post("/api/photos", async (req: Request, res: Response) => {
    try {
      const validatedData = insertPhotoSchema.parse(req.body);
      const photo = await storage.createPhoto(validatedData);
      res.status(201).json(photo);
    } catch (error) {
      console.error("Create photo error:", error);
      res.status(400).json({ error: "Invalid photo data" });
    }
  });

  // ==================== Suppliers ====================
  app.get("/api/suppliers", async (_req: Request, res: Response) => {
    try {
      const suppliers = await storage.getAllSuppliers();
      res.json(suppliers);
    } catch (error) {
      console.error("Get suppliers error:", error);
      res.status(500).json({ error: "Failed to fetch suppliers" });
    }
  });

  app.post("/api/suppliers", async (req: Request, res: Response) => {
    try {
      const validatedData = insertSupplierSchema.parse(req.body);
      const supplier = await storage.createSupplier(validatedData);
      res.status(201).json(supplier);
    } catch (error) {
      console.error("Create supplier error:", error);
      res.status(400).json({ error: "Invalid supplier data" });
    }
  });

  app.patch("/api/suppliers/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const supplier = await storage.updateSupplier(id, req.body);
      if (!supplier) {
        return res.status(404).json({ error: "Supplier not found" });
      }
      res.json(supplier);
    } catch (error) {
      console.error("Update supplier error:", error);
      res.status(400).json({ error: "Failed to update supplier" });
    }
  });

  // ==================== Items ====================
  app.get("/api/items", async (_req: Request, res: Response) => {
    try {
      const items = await storage.getAllItems();
      res.json(items);
    } catch (error) {
      console.error("Get items error:", error);
      res.status(500).json({ error: "Failed to fetch items" });
    }
  });

  app.post("/api/items", async (req: Request, res: Response) => {
    try {
      const validatedData = insertItemSchema.parse(req.body);
      const item = await storage.createItem(validatedData);
      res.status(201).json(item);
    } catch (error) {
      console.error("Create item error:", error);
      res.status(400).json({ error: "Invalid item data" });
    }
  });

  app.patch("/api/items/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const item = await storage.updateItem(id, req.body);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Update item error:", error);
      res.status(400).json({ error: "Failed to update item" });
    }
  });

  // ==================== Warehouses ====================
  app.get("/api/warehouses", async (_req: Request, res: Response) => {
    try {
      const warehouses = await storage.getAllWarehouses();
      res.json(warehouses);
    } catch (error) {
      console.error("Get warehouses error:", error);
      res.status(500).json({ error: "Failed to fetch warehouses" });
    }
  });

  app.post("/api/warehouses", async (req: Request, res: Response) => {
    try {
      const validatedData = insertWarehouseSchema.parse(req.body);
      const warehouse = await storage.createWarehouse(validatedData);
      res.status(201).json(warehouse);
    } catch (error) {
      console.error("Create warehouse error:", error);
      res.status(400).json({ error: "Invalid warehouse data" });
    }
  });

  // ==================== Stock Movements ====================
  app.get("/api/stock-movements/item/:itemId", async (req: Request, res: Response) => {
    try {
      const itemId = parseInt(req.params.itemId);
      const movements = await storage.getStockMovementsByItemId(itemId);
      res.json(movements);
    } catch (error) {
      console.error("Get stock movements error:", error);
      res.status(500).json({ error: "Failed to fetch stock movements" });
    }
  });

  app.post("/api/stock-movements", async (req: Request, res: Response) => {
    try {
      const validatedData = insertStockMovementSchema.parse(req.body);
      
      // Calculate new current stock
      const currentStock = await storage.getCurrentStock(
        validatedData.warehouseId,
        validatedData.itemId
      );
      
      const quantity = parseFloat(validatedData.quantity);
      let newStock = currentStock;
      
      if (validatedData.movementType === "in") {
        newStock += quantity;
      } else if (validatedData.movementType === "out") {
        newStock -= quantity;
      }
      
      const movement = await storage.createStockMovement({
        ...validatedData,
        currentStock: newStock.toString(),
      });
      
      res.status(201).json(movement);
    } catch (error) {
      console.error("Create stock movement error:", error);
      res.status(400).json({ error: "Invalid stock movement data" });
    }
  });

  // ==================== BOM ====================
  app.get("/api/projects/:projectId/bom", async (req: Request, res: Response) => {
    try {
      const projectId = parseInt(req.params.projectId);
      const bomData = await storage.getBOMByProjectId(projectId);
      res.json(bomData);
    } catch (error) {
      console.error("Get BOM error:", error);
      res.status(500).json({ error: "Failed to fetch BOM" });
    }
  });

  app.post("/api/bom", async (req: Request, res: Response) => {
    try {
      const validatedData = insertBomSchema.parse(req.body);
      const bom = await storage.createBOM(validatedData);
      res.status(201).json(bom);
    } catch (error) {
      console.error("Create BOM error:", error);
      res.status(400).json({ error: "Invalid BOM data" });
    }
  });

  // ==================== Purchase Orders ====================
  app.get("/api/purchase-orders", async (_req: Request, res: Response) => {
    try {
      const orders = await storage.getAllPurchaseOrders();
      res.json(orders);
    } catch (error) {
      console.error("Get purchase orders error:", error);
      res.status(500).json({ error: "Failed to fetch purchase orders" });
    }
  });

  app.post("/api/purchase-orders", async (req: Request, res: Response) => {
    try {
      const validatedData = insertPurchaseOrderSchema.parse(req.body);
      const order = await storage.createPurchaseOrder(validatedData);
      res.status(201).json(order);
    } catch (error) {
      console.error("Create purchase order error:", error);
      res.status(400).json({ error: "Invalid purchase order data" });
    }
  });

  app.patch("/api/purchase-orders/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const order = await storage.updatePurchaseOrder(id, req.body);
      if (!order) {
        return res.status(404).json({ error: "Purchase order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Update purchase order error:", error);
      res.status(400).json({ error: "Failed to update purchase order" });
    }
  });

  app.get("/api/purchase-orders/:id/items", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const items = await storage.getPurchaseOrderItems(id);
      res.json(items);
    } catch (error) {
      console.error("Get purchase order items error:", error);
      res.status(500).json({ error: "Failed to fetch purchase order items" });
    }
  });

  app.post("/api/purchase-order-items", async (req: Request, res: Response) => {
    try {
      const validatedData = insertPurchaseOrderItemSchema.parse(req.body);
      const item = await storage.createPurchaseOrderItem(validatedData);
      res.status(201).json(item);
    } catch (error) {
      console.error("Create purchase order item error:", error);
      res.status(400).json({ error: "Invalid purchase order item data" });
    }
  });

  // ==================== Consumption Records ====================
  app.get("/api/projects/:projectId/consumption", async (req: Request, res: Response) => {
    try {
      const projectId = parseInt(req.params.projectId);
      const records = await storage.getConsumptionRecordsByProjectId(projectId);
      res.json(records);
    } catch (error) {
      console.error("Get consumption records error:", error);
      res.status(500).json({ error: "Failed to fetch consumption records" });
    }
  });

  app.post("/api/consumption-records", async (req: Request, res: Response) => {
    try {
      const validatedData = insertConsumptionRecordSchema.parse(req.body);
      const record = await storage.createConsumptionRecord(validatedData);
      res.status(201).json(record);
    } catch (error) {
      console.error("Create consumption record error:", error);
      res.status(400).json({ error: "Invalid consumption record data" });
    }
  });

  // ==================== Trucks ====================
  app.get("/api/trucks", async (_req: Request, res: Response) => {
    try {
      const trucks = await storage.getAllTrucks();
      res.json(trucks);
    } catch (error) {
      console.error("Get trucks error:", error);
      res.status(500).json({ error: "Failed to fetch trucks" });
    }
  });

  app.post("/api/trucks", async (req: Request, res: Response) => {
    try {
      const validatedData = insertTruckSchema.parse(req.body);
      const truck = await storage.createTruck(validatedData);
      res.status(201).json(truck);
    } catch (error) {
      console.error("Create truck error:", error);
      res.status(400).json({ error: "Invalid truck data" });
    }
  });

  app.patch("/api/trucks/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const truck = await storage.updateTruck(id, req.body);
      if (!truck) {
        return res.status(404).json({ error: "Truck not found" });
      }
      res.json(truck);
    } catch (error) {
      console.error("Update truck error:", error);
      res.status(400).json({ error: "Failed to update truck" });
    }
  });

  // ==================== Concrete Orders ====================
  app.get("/api/concrete-orders", async (_req: Request, res: Response) => {
    try {
      const orders = await storage.getAllConcreteOrders();
      res.json(orders);
    } catch (error) {
      console.error("Get concrete orders error:", error);
      res.status(500).json({ error: "Failed to fetch concrete orders" });
    }
  });

  app.post("/api/concrete-orders", async (req: Request, res: Response) => {
    try {
      const validatedData = insertConcreteOrderSchema.parse(req.body);
      const order = await storage.createConcreteOrder(validatedData);
      res.status(201).json(order);
    } catch (error) {
      console.error("Create concrete order error:", error);
      res.status(400).json({ error: "Invalid concrete order data" });
    }
  });

  app.patch("/api/concrete-orders/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const order = await storage.updateConcreteOrder(id, req.body);
      if (!order) {
        return res.status(404).json({ error: "Concrete order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Update concrete order error:", error);
      res.status(400).json({ error: "Failed to update concrete order" });
    }
  });

  // ==================== Batches ====================
  app.get("/api/batches", async (_req: Request, res: Response) => {
    try {
      const batches = await storage.getAllBatches();
      res.json(batches);
    } catch (error) {
      console.error("Get batches error:", error);
      res.status(500).json({ error: "Failed to fetch batches" });
    }
  });

  app.post("/api/batches", async (req: Request, res: Response) => {
    try {
      const validatedData = insertBatchSchema.parse(req.body);
      const batch = await storage.createBatch(validatedData);
      res.status(201).json(batch);
    } catch (error) {
      console.error("Create batch error:", error);
      res.status(400).json({ error: "Invalid batch data" });
    }
  });

  // ==================== Dispatches ====================
  app.get("/api/dispatches", async (_req: Request, res: Response) => {
    try {
      const dispatches = await storage.getAllDispatches();
      res.json(dispatches);
    } catch (error) {
      console.error("Get dispatches error:", error);
      res.status(500).json({ error: "Failed to fetch dispatches" });
    }
  });

  app.post("/api/dispatches", async (req: Request, res: Response) => {
    try {
      const validatedData = insertDispatchSchema.parse(req.body);
      const dispatch = await storage.createDispatch(validatedData);
      
      // Update truck status to in_use
      await storage.updateTruck(validatedData.truckId, { status: "in_use" });
      
      // Update concrete order status to dispatched
      await storage.updateConcreteOrder(validatedData.orderId, { status: "dispatched" });
      
      res.status(201).json(dispatch);
    } catch (error) {
      console.error("Create dispatch error:", error);
      res.status(400).json({ error: "Invalid dispatch data" });
    }
  });

  app.patch("/api/dispatches/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const dispatch = await storage.updateDispatch(id, req.body);
      
      if (!dispatch) {
        return res.status(404).json({ error: "Dispatch not found" });
      }
      
      // If dispatch is delivered, update truck status back to available
      if (req.body.status === "delivered") {
        await storage.updateTruck(dispatch.truckId, { status: "available" });
        await storage.updateConcreteOrder(dispatch.orderId, { status: "delivered" });
      }
      
      res.json(dispatch);
    } catch (error) {
      console.error("Update dispatch error:", error);
      res.status(400).json({ error: "Failed to update dispatch" });
    }
  });

  // ==================== GPS Logs ====================
  app.post("/api/driver/gps", async (req: Request, res: Response) => {
    try {
      const validatedData = insertGpsLogSchema.parse(req.body);
      const log = await storage.createGPSLog(validatedData);
      res.status(201).json(log);
    } catch (error) {
      console.error("Create GPS log error:", error);
      res.status(400).json({ error: "Invalid GPS log data" });
    }
  });

  app.get("/api/trucks/:truckId/gps-logs", async (req: Request, res: Response) => {
    try {
      const truckId = parseInt(req.params.truckId);
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
      const logs = await storage.getGPSLogsByTruckId(truckId, limit);
      res.json(logs);
    } catch (error) {
      console.error("Get GPS logs error:", error);
      res.status(500).json({ error: "Failed to fetch GPS logs" });
    }
  });

  // ==================== Mobile Driver API ====================
  app.post("/api/driver/dispatch/:dispatchId/accept", async (req: Request, res: Response) => {
    try {
      const user = req.user as any;
      if (!user || user.role !== "driver") {
        return res.status(403).json({ error: "Only drivers can accept dispatches" });
      }

      const dispatchId = parseInt(req.params.dispatchId);
      const driverId = user.id;
      
      const existingDispatch = await storage.getDispatchById(dispatchId);
      if (!existingDispatch) {
        return res.status(404).json({ error: "Dispatch not found" });
      }

      if (existingDispatch.status !== "pending") {
        return res.status(400).json({ error: "Dispatch is no longer available" });
      }
      
      const dispatch = await storage.updateDispatch(dispatchId, {
        driverId,
        status: "assigned",
      });
      
      res.json(dispatch);
    } catch (error) {
      console.error("Accept dispatch error:", error);
      res.status(400).json({ error: "Failed to accept dispatch" });
    }
  });

  app.put("/api/driver/dispatch/:dispatchId/status", async (req: Request, res: Response) => {
    try {
      const user = req.user as any;
      if (!user || user.role !== "driver") {
        return res.status(403).json({ error: "Only drivers can update dispatch status" });
      }

      const dispatchId = parseInt(req.params.dispatchId);
      const { status } = req.body;
      
      const existingDispatch = await storage.getDispatchById(dispatchId);
      if (!existingDispatch) {
        return res.status(404).json({ error: "Dispatch not found" });
      }

      if (existingDispatch.driverId !== user.id) {
        return res.status(403).json({ error: "You can only update your own dispatches" });
      }

      const validTransitions: Record<string, string[]> = {
        "assigned": ["en_route"],
        "en_route": ["arrived"],
        "arrived": ["delivered"],
        "delivered": [],
      };

      if (!validTransitions[existingDispatch.status]?.includes(status)) {
        return res.status(400).json({ 
          error: `Cannot transition from ${existingDispatch.status} to ${status}` 
        });
      }
      
      const updateData: any = { status };
      
      if (status === "arrived") {
        updateData.actualArrival = new Date();
      }
      
      const dispatch = await storage.updateDispatch(dispatchId, updateData);
      
      if (status === "delivered") {
        const truck = await storage.getTruckById(dispatch!.truckId);
        const order = await storage.getConcreteOrderById(dispatch!.orderId);
        
        if (truck) await storage.updateTruck(dispatch!.truckId, { status: "available" });
        if (order) await storage.updateConcreteOrder(dispatch!.orderId, { status: "delivered" });
      }
      
      res.json(dispatch);
    } catch (error) {
      console.error("Update dispatch status error:", error);
      res.status(400).json({ error: "Failed to update dispatch status" });
    }
  });

  app.post("/api/driver/dispatch/:dispatchId/pod", async (req: Request, res: Response) => {
    try {
      const user = req.user as any;
      if (!user || user.role !== "driver") {
        return res.status(403).json({ error: "Only drivers can upload POD" });
      }

      const dispatchId = parseInt(req.params.dispatchId);
      const { podPhoto, podSignature, deliveredQty } = req.body;
      
      const existingDispatch = await storage.getDispatchById(dispatchId);
      if (!existingDispatch) {
        return res.status(404).json({ error: "Dispatch not found" });
      }

      if (existingDispatch.driverId !== user.id) {
        return res.status(403).json({ error: "You can only upload POD for your own dispatches" });
      }

      if (existingDispatch.status !== "arrived") {
        return res.status(400).json({ error: "Can only upload POD after arrival" });
      }
      
      if (!podPhoto || !podSignature || !deliveredQty) {
        return res.status(400).json({ error: "Missing required POD data" });
      }
      
      const dispatch = await storage.updateDispatch(dispatchId, {
        podPhoto,
        podSignature,
        deliveredQty,
        status: "delivered",
      });
      
      const truck = await storage.getTruckById(dispatch!.truckId);
      const order = await storage.getConcreteOrderById(dispatch!.orderId);
      
      if (truck) await storage.updateTruck(dispatch!.truckId, { status: "available" });
      if (order) await storage.updateConcreteOrder(dispatch!.orderId, { status: "delivered" });
      
      res.json(dispatch);
    } catch (error) {
      console.error("Upload POD error:", error);
      res.status(400).json({ error: "Failed to upload POD" });
    }
  });

  // ==================== Reports ====================
  app.get("/api/reports", async (_req: Request, res: Response) => {
    try {
      // Placeholder for reports
      res.json({ message: "Reports endpoint - Coming soon" });
    } catch (error) {
      console.error("Get reports error:", error);
      res.status(500).json({ error: "Failed to fetch reports" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
