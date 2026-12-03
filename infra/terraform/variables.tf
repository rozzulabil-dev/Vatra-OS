variable "proxmox_endpoint" {
  type        = string
  description = "Proxmox VE API URL (e.g. https://192.0.2.10:8006/)"

  validation {
    condition     = can(regex("^https?://", var.proxmox_endpoint))
    error_message = "proxmox_endpoint must start with http:// or https://."
  }
}

variable "proxmox_api_token" {
  type        = string
  sensitive   = true
  description = "Proxmox API token in user@realm!tokenid=secret format (supply via TF_VAR_proxmox_api_token)"
}

variable "proxmox_insecure" {
  type        = bool
  default     = false
  description = "Allow self-signed TLS certificates on Proxmox VE API (lab use only)"
}

variable "proxmox_node" {
  type        = string
  default     = "pve"
  description = "Target Proxmox VE node name"
}

variable "datastore_id" {
  type        = string
  default     = "local-lvm"
  description = "Proxmox datastore ID for VM OS disks"
}

variable "iso_datastore_id" {
  type        = string
  default     = "local"
  description = "Proxmox datastore ID containing the VatraOS ISO"
}

variable "vatraos_version" {
  type        = string
  default     = "5.1.0"
  description = "Target VatraOS release version"
}

variable "vatraos_iso_filename" {
  type        = string
  default     = "vatraos-v5.1.0-amd64.iso"
  description = "VatraOS bootable ISO filename uploaded to iso_datastore_id"
}

variable "wan_bridge" {
  type        = string
  default     = "vmbr0"
  description = "Proxmox bridge attached to WAN / management uplink"
}

variable "lan_bridge" {
  type        = string
  default     = "vmbr1"
  description = "Proxmox bridge attached to internal LAN / peer segment"
}

variable "ssh_public_key" {
  type        = string
  default     = ""
  description = "Optional SSH public key injected via cloud-init / metadata"
}

variable "router_nodes" {
  type = map(object({
    vm_id     = number
    mgmt_ip   = string
    cores     = optional(number, 2)
    memory_mb = optional(number, 2048)
    disk_gb   = optional(number, 8)
    role      = optional(string, "core")
  }))
  description = "Map of VatraOS lab router VMs to provision"

  validation {
    condition     = alltrue([for _, n in var.router_nodes : n.vm_id >= 100 && n.vm_id <= 999999 && n.disk_gb >= 2])
    error_message = "Each router node requires vm_id >= 100 and disk_gb >= 2."
  }
}
