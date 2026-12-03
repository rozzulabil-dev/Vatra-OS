output "vm_ids" {
  description = "Provisioned Proxmox VM IDs keyed by router name"
  value       = { for k, v in proxmox_virtual_environment_vm.vatra_node : k => v.vm_id }
}

output "router_ips" {
  description = "Configured management IP addresses keyed by router name"
  value       = { for k, v in var.router_nodes : k => v.mgmt_ip }
}

output "ansible_inventory_path" {
  description = "Generated Ansible inventory path"
  value       = local_file.ansible_inventory.filename
}
