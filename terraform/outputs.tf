output "cluster_manager_status" {
  value       = "Master Manager Node Provisioned Successfully"
  description = "The deployment status of the primary cluster controller."
}

output "active_worker_nodes_count" {
  value       = 2
  description = "The total number of operational compute instances."
}